import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

interface Answer {
  part: 1 | 2 | 3;
  question: string;
  answer: string;
}

interface Body {
  answers: Answer[];
  hasAudio?: boolean;
}

const partFeedbackSchema = {
  type: 'object',
  properties: {
    mistakes: { type: 'array', items: { type: 'string' } },
    corrections: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          incorrect: { type: 'string' },
          corrected: { type: 'string' },
          explanation: { type: 'string' },
        },
        required: ['incorrect', 'corrected', 'explanation'],
      },
    },
    feedback: { type: 'string' },
    suggestions: { type: 'array', items: { type: 'string' } },
  },
  required: ['mistakes', 'corrections', 'feedback', 'suggestions'],
};

const criterionSchema = {
  type: 'object',
  properties: { band: { type: 'number' }, feedback: { type: 'string' } },
  required: ['band', 'feedback'],
};

const schema = {
  type: 'object',
  properties: {
    partFeedback: {
      type: 'object',
      properties: {
        part1: partFeedbackSchema,
        part2: partFeedbackSchema,
        part3: partFeedbackSchema,
      },
      required: ['part1', 'part2', 'part3'],
    },
    overall: {
      type: 'object',
      properties: {
        band: { type: 'number' },
        criteria: {
          type: 'object',
          properties: {
            fluencyCoherence: criterionSchema,
            lexicalResource: criterionSchema,
            grammaticalRangeAccuracy: criterionSchema,
            pronunciation: {
              type: 'object',
              properties: {
                band: { type: 'number' },
                feedback: { type: 'string' },
                audioOnly: { type: 'boolean' },
              },
              required: ['band', 'feedback', 'audioOnly'],
            },
          },
          required: ['fluencyCoherence', 'lexicalResource', 'grammaticalRangeAccuracy', 'pronunciation'],
        },
        strengths: { type: 'array', items: { type: 'string' } },
        weaknesses: { type: 'array', items: { type: 'string' } },
        advice: { type: 'array', items: { type: 'string' } },
      },
      required: ['band', 'criteria', 'strengths', 'weaknesses', 'advice'],
    },
  },
  required: ['partFeedback', 'overall'],
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    if (!LOVABLE_API_KEY) {
      return new Response(JSON.stringify({ error: 'AI service is not configured.' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { answers, hasAudio }: Body = await req.json();
    if (!Array.isArray(answers) || answers.length === 0) {
      return new Response(JSON.stringify({ error: 'No answers submitted.' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const totalWords = answers.reduce((n, a) => n + (a.answer?.trim().split(/\s+/).filter(Boolean).length || 0), 0);
    if (totalWords < 20) {
      return new Response(JSON.stringify({ error: 'Answers are too short to evaluate.' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const byPart = (p: 1 | 2 | 3) =>
      answers.filter((a) => a.part === p)
        .map((a, i) => `Q${i + 1}: ${a.question}\nAnswer: ${a.answer || '(no answer)'}`)
        .join('\n\n') || '(no answers)';

    const transcript =
      `=== PART 1 ===\n${byPart(1)}\n\n=== PART 2 ===\n${byPart(2)}\n\n=== PART 3 ===\n${byPart(3)}`;

    const system = `You are a certified IELTS Speaking examiner with 15+ years of experience. Evaluate the candidate's Speaking test using the official IELTS Speaking band descriptors (0-9, half bands allowed).

Return ONLY valid JSON matching the provided schema.

For EACH part (Part 1, Part 2, Part 3) provide:
- mistakes: 2-5 concrete mistakes the candidate made in that part (grammar, word choice, coherence, task response, etc.). Short bullet points.
- corrections: 2-5 concrete corrections drawn from the candidate's actual sentences (incorrect -> corrected, with a short explanation).
- feedback: 2-4 sentences of examiner-style feedback on how the candidate performed in that part.
- suggestions: 3-5 short, practical suggestions for improving that specific part.

For "overall":
- band: realistic overall band score (0-9, half bands). Do NOT inflate.
- criteria: honest band + short feedback for Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, and Pronunciation.
  - Pronunciation cannot be judged from text. If no audio is available, set pronunciation.audioOnly = true and give a neutral estimated band with feedback saying pronunciation needs audio to judge fully.
- strengths: 3-5 clear overall strengths.
- weaknesses: 3-5 clear overall weaknesses.
- advice: 4-6 practical, specific pieces of advice the candidate can act on to achieve a higher band.

Be honest, specific, and examiner-like. Ground every mistake, correction and comment in the candidate's actual transcript.`;

    const userMsg = `Audio available: ${hasAudio ? 'no (text-only transcript from voice input)' : 'no (text-only transcript)'}\n\nCandidate transcript:\n"""\n${transcript}\n"""`;

    const resp = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: userMsg },
        ],
        tools: [{
          type: 'function',
          function: {
            name: 'submit_speaking_evaluation',
            description: 'Submit the structured IELTS Speaking evaluation',
            parameters: schema,
          },
        }],
        tool_choice: { type: 'function', function: { name: 'submit_speaking_evaluation' } },
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      const status = resp.status === 429 ? 429 : resp.status === 402 ? 402 : 502;
      const msg = resp.status === 429
        ? 'AI service is busy. Please try again in a moment.'
        : resp.status === 402
        ? 'AI credits exhausted. Please add credits to continue.'
        : 'AI evaluation failed. Please try again.';
      console.error('Gateway error', resp.status, errText);
      return new Response(JSON.stringify({ error: msg }), {
        status, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const data = await resp.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall?.function?.arguments) {
      return new Response(JSON.stringify({ error: 'AI returned an invalid response. Please try again.' }), {
        status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const evaluation = JSON.parse(toolCall.function.arguments);
    return new Response(JSON.stringify({ evaluation }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    console.error('evaluate-speaking error:', e);
    return new Response(JSON.stringify({ error: 'Something went wrong. Please try again.' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
