import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

interface Body {
  essay: string;
  topic?: string;
  taskType?: 'task1' | 'task2';
}

const schema = {
  type: 'object',
  properties: {
    detectedTask: { type: 'string', enum: ['task1', 'task2'] },
    overallBand: { type: 'number' },
    criteria: {
      type: 'object',
      properties: {
        taskAchievementOrResponse: {
          type: 'object',
          properties: {
            label: { type: 'string' },
            band: { type: 'number' },
            feedback: { type: 'string' },
          },
          required: ['label', 'band', 'feedback'],
        },
        coherenceCohesion: {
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
      },
      required: ['taskAchievementOrResponse', 'coherenceCohesion', 'lexicalResource', 'grammaticalRangeAccuracy'],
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
    vocabulary: {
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
        collocations: { type: 'array', items: { type: 'string' } },
      },
      required: ['strong', 'weakOrRepetitive', 'suggestions', 'collocations'],
    },
    improvementAdvice: { type: 'array', items: { type: 'string' } },
    whatPreventsHigherBand: { type: 'string' },
    modelAnswer: { type: 'string' },
  },
  required: [
    'detectedTask', 'overallBand', 'criteria', 'grammarMistakes',
    'vocabulary', 'improvementAdvice', 'whatPreventsHigherBand', 'modelAnswer',
  ],
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    if (!LOVABLE_API_KEY) {
      return new Response(JSON.stringify({ error: 'AI service is not configured.' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { essay, topic, taskType }: Body = await req.json();
    if (!essay || essay.trim().length < 20) {
      return new Response(JSON.stringify({ error: 'Essay is too short to evaluate.' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const system = `You are a certified IELTS Writing examiner with 15+ years of experience. Evaluate the submitted essay strictly using the official IELTS band descriptors (0-9, half bands allowed).

- Automatically detect whether it's IELTS Academic Writing Task 1 (report describing visual data / process) or Task 2 (opinion/argument essay). If the user provides a hint, use it but override if content clearly indicates otherwise.
- Provide realistic, honest band scores. Do NOT inflate scores.
- Label the first criterion "Task Achievement" for Task 1, "Task Response" for Task 2.
- Grammar mistakes: list up to 8 concrete examples taken from the essay.
- Vocabulary: identify real words used in the essay.
- Model answer: write a genuine high-quality band 8.5+ sample response appropriate to the detected task (150+ words for Task 1, 250+ for Task 2).
- Keep feedback practical, specific, and examiner-like.
- Output ONLY valid JSON matching the provided schema.`;

    const userMsg = `${taskType ? `Task hint: ${taskType.toUpperCase()}\n` : ''}${topic ? `Prompt/Topic:\n${topic}\n\n` : ''}Student's essay:\n"""\n${essay}\n"""`;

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
            name: 'submit_evaluation',
            description: 'Submit the IELTS Writing evaluation',
            parameters: schema,
          },
        }],
        tool_choice: { type: 'function', function: { name: 'submit_evaluation' } },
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
    console.error('evaluate-essay error:', e);
    return new Response(JSON.stringify({ error: 'Something went wrong. Please try again.' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
