import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

const str = { type: 'string' };
const num = { type: 'number' };
const schema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    detectedTask: { type: 'string', enum: ['task1', 'task2'] },
    overallBand: num,
    criteria: {
      type: 'object',
      additionalProperties: false,
      properties: {
        taskResponse: num, coherence: num, lexical: num, grammar: num,
      },
      required: ['taskResponse', 'coherence', 'lexical', 'grammar'],
    },
    criteriaFeedback: {
      type: 'object',
      additionalProperties: false,
      properties: { taskResponse: str, coherence: str, lexical: str, grammar: str },
      required: ['taskResponse', 'coherence', 'lexical', 'grammar'],
    },
    summary: str,
    errors: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          original: str,
          corrected: str,
          category: { type: 'string', enum: ['grammar', 'word_choice', 'unnatural', 'repetition', 'sentence_structure', 'coherence', 'task'] },
          explanation: str,
          avoidTip: str,
        },
        required: ['original', 'corrected', 'category', 'explanation', 'avoidTip'],
      },
    },
    improvedVersion: str,
  },
  required: ['detectedTask', 'overallBand', 'criteria', 'criteriaFeedback', 'summary', 'errors', 'improvedVersion'],
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    if (!LOVABLE_API_KEY) return json({ error: 'AI analysis is not configured (missing AI key).' }, 500);
    const { text, task, question } = await req.json() as { text?: string; task?: string; question?: string };
    if (!text || text.trim().split(/\s+/).length < 40) return json({ error: 'Please paste at least 40 words of your response.' }, 400);
    if (text.length > 12000) return json({ error: 'Response is too long. Please paste a single task.' }, 400);

    const system = `You are an experienced IELTS Writing teacher giving an ESTIMATED (unofficial) assessment using the public IELTS band descriptors.
Task type: ${task === 'task1' || task === 'task2' ? task + ' (chosen by the student)' : 'auto-detect: Task 1 describes visual data/process/map/letter; Task 2 is an essay'}.
Score realistically in 0.5 steps (do not inflate). "taskResponse" means Task Achievement for Task 1.
List the concrete errors found (up to 25). "original" MUST be copied EXACTLY, character for character, from the student's text (a short phrase, max ~12 words) so it can be highlighted. Each correction must be a drop-in replacement. Explanations should be simple. avoidTip gives a short example of how to avoid the mistake.
Write improvedVersion preserving the student's ideas and structure, fixing errors and upgrading language moderately. Answer in English only.`;
    const user = `${question ? `Task question:\n"""\n${question}\n"""\n\n` : ''}Student response:\n"""\n${text}\n"""`;

    const resp = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${LOVABLE_API_KEY}` },
      body: JSON.stringify({
        model: 'openai/gpt-6-astra',
        reasoning_effort: 'low',
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
        response_format: { type: 'json_schema', json_schema: { name: 'mistake_analysis', strict: true, schema } },
      }),
    });

    if (!resp.ok) {
      const t = await resp.text();
      console.error('Gateway error', resp.status, t);
      let msg = 'AI analysis failed. Please try again.';
      try { msg = JSON.parse(t)?.error?.message || JSON.parse(t)?.message || msg; } catch { /* keep */ }
      if (resp.status === 429) msg = 'AI service is busy. Please try again in a moment.';
      if (resp.status === 402) msg = msg || 'AI credits exhausted.';
      return json({ error: msg }, [402, 403, 429].includes(resp.status) ? resp.status : 502);
    }
    const data = await resp.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) return json({ error: 'The AI returned no analysis. Please try again.' }, 502);
    return json({ result: JSON.parse(content) });
  } catch (e) {
    console.error('analyze-mistakes error:', e);
    return json({ error: 'Something went wrong. Please try again.' }, 500);
  }
});
