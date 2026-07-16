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

const schema = {
  type: 'object',
  properties: {
    overallBand: { type: 'number' },
    criteria: {
      type: 'object',
      properties: {
        fluencyCoherence: {
          type: 'object',
          properties: { band: { type: 'number' }, feedback: { type: 'string' } },
          required: ['band', 'feedback'],
        },
        lexicalResource: {
          type: 'object',
          properties: { band: { type: 'number' }, feedback: { type: 'string' } },
          required: ['band', 'feedback'],
        },
        grammaticalRangeAccuracy: {
          type: 'object',
          properties: { band: { type: 'number' }, feedback: { type: 'string' } },
          required: ['band', 'feedback'],
        },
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
    grammarMistakes: {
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
    vocabularyFeedback: {
      type: 'object',
      properties: {
        strong: { type: 'array', items: { type: 'string' } },
        weakOrRepetitive: { type: 'array', items: { type: 'string' } },
        suggestions: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              instead_of: { type: 'string' },
              use: { type: 'string' },
            },
            required: ['instead_of', 'use'],
          },
        },
      },
      required: ['strong', 'weakOrRepetitive', 'suggestions'],
    },
    improvementTips: { type: 'array', items: { type: 'string' } },
    band9Samples: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          question: { type: 'string' },
          sample: { type: 'string' },
        },
        required: ['question', 'sample'],
      },
    },
  },
  required: ['overallBand', 'criteria', 'grammarMistakes', 'vocabularyFeedback', 'improvementTips', 'band9Samples'],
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

    const transcript = answers.map((a, i) =>
      `[Part ${a.part}] Q${i + 1}: ${a.question}\nAnswer: ${a.answer || '(no answer)'}\n`
    ).join('\n');

    const system = `You are a certified IELTS Speaking examiner with 15+ years of experience. Evaluate the candidate's Speaking test performance strictly using the official IELTS Speaking band descriptors (0-9, half bands allowed).

- Provide realistic, honest band scores. Do NOT inflate.
- Pronunciation cannot be judged from text. If no audio is provided, set pronunciation.audioOnly = true and give a neutral estimated band with feedback stating pronunciation requires audio; otherwise judge naturally.
- Grammar mistakes: extract up to 8 concrete examples from the candidate's actual answers.
- Vocabulary: base on real words the candidate used.
- Band 9 samples: choose 3-4 of the trickiest questions from the transcript and rewrite them as high-quality band 9 model answers (natural spoken English, not written essay style).
- Keep feedback practical, specific, and examiner-like.
- Output ONLY valid JSON matching the provided schema.`;

    const userMsg = `Audio available: ${hasAudio ? 'no (text-only transcript)' : 'no (text-only transcript)'}\n\nCandidate transcript:\n"""\n${transcript}\n"""`;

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
            description: 'Submit the IELTS Speaking evaluation',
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
