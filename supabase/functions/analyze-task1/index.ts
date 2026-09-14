import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

const schema = {
  type: 'object',
  properties: {
    taskType: { type: 'string' },
    taskTypeConfidence: { type: 'string', enum: ['high', 'medium', 'low'] },
    questionText: { type: 'string', description: 'The Task 1 question/prompt as written in the image' },
    whatItShows: { type: 'string' },
    mainFeatures: { type: 'array', items: { type: 'string' } },
    keyData: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          value: { type: 'string' },
          note: { type: 'string' },
        },
        required: ['label', 'value', 'note'],
      },
    },
    comparisons: { type: 'array', items: { type: 'string' } },
    similarities: { type: 'array', items: { type: 'string' } },
    trends: { type: 'array', items: { type: 'string' } },
    significantFeatures: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          feature: { type: 'string' },
          whyImportant: { type: 'string' },
          attention: { type: 'string', enum: ['high', 'medium', 'low'] },
        },
        required: ['feature', 'whyImportant', 'attention'],
      },
    },
    overview: {
      type: 'object',
      properties: {
        include: { type: 'array', items: { type: 'string' } },
        exclude: { type: 'array', items: { type: 'string' } },
        modelOverview: { type: 'string' },
      },
      required: ['include', 'exclude', 'modelOverview'],
    },
    paragraphPlan: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          paragraph: { type: 'string' },
          content: { type: 'string' },
        },
        required: ['paragraph', 'content'],
      },
    },
    vocabulary: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          word: { type: 'string' },
          use: { type: 'string' },
        },
        required: ['word', 'use'],
      },
    },
    usefulPhrases: { type: 'array', items: { type: 'string' } },
    grammar: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          structure: { type: 'string' },
          example: { type: 'string' },
        },
        required: ['structure', 'example'],
      },
    },
    bandBoosters: { type: 'array', items: { type: 'string' } },
    mistakesToAvoid: { type: 'array', items: { type: 'string' } },
  },
  required: [
    'taskType', 'taskTypeConfidence', 'questionText', 'whatItShows', 'mainFeatures',
    'keyData', 'comparisons', 'similarities', 'trends', 'significantFeatures',
    'overview', 'paragraphPlan', 'vocabulary', 'usefulPhrases', 'grammar',
    'bandBoosters', 'mistakesToAvoid',
  ],
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    if (!LOVABLE_API_KEY) return json({ error: 'AI service is not configured.' }, 500);

    const { image } = await req.json() as { image?: string };
    if (!image || !image.startsWith('data:image/')) {
      return json({ error: 'Please upload a clear image of the Task 1 question.' }, 400);
    }

    const system = `You are a certified IELTS Writing examiner and Task 1 coach. You are given an image of a real IELTS Academic Writing Task 1 question (chart, graph, table, map, process diagram, or a mix).

Read the image carefully: the question prompt, the title, axis labels, units, legend, categories and every number you can actually see.

Then produce a practical analysis that helps a student plan a Band 8 answer:
- taskType: name the exact type (e.g. "Bar chart", "Line graph", "Table", "Pie charts (two)", "Map (before/after)", "Process diagram", "Mixed: line graph + table").
- questionText: transcribe the prompt as written. If unreadable, say what it most likely asks.
- mainFeatures: the features that MUST be mentioned in the answer.
- keyData: the important individual figures — use the real numbers/units/years from the image (approximate with "about"/"roughly" when reading between gridlines). For pie charts give percentages or approximate proportions; for maps/processes list stages or changes instead of figures.
- comparisons, similarities, trends: concrete, data-backed statements (highest/lowest, largest increase, doubled, remained stable, opposite patterns...).
- significantFeatures: rank what deserves the most words, with why.
- overview: what to include, what NOT to include (no specific data, no opinions, no reasons, no conclusions...), plus one strong model overview sentence or two based on the real data.
- paragraphPlan: introduction, overview, body 1, body 2 (adapt to the task type) with what goes in each.
- vocabulary and usefulPhrases: specific to THIS task, not generic filler.
- grammar: structures for describing this data with a short example built from the real figures.
- bandBoosters: small, high-value details (comparative structures, precise data grouping, correct tense, units, approximation language, cohesion).
- mistakesToAvoid: task-specific traps.

Never invent data that is not visible. If a number is unclear, mark it as approximate. Output ONLY valid JSON matching the schema.`;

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
          {
            role: 'user',
            content: [
              { type: 'text', text: 'Analyse this IELTS Writing Task 1 question image.' },
              { type: 'image_url', image_url: { url: image } },
            ],
          },
        ],
        tools: [{
          type: 'function',
          function: { name: 'submit_task1_analysis', description: 'Submit the Task 1 analysis', parameters: schema },
        }],
        tool_choice: { type: 'function', function: { name: 'submit_task1_analysis' } },
      }),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      console.error('Gateway error', resp.status, errText);
      const status = resp.status === 429 ? 429 : resp.status === 402 ? 402 : 502;
      const msg = resp.status === 429
        ? 'AI service is busy. Please try again in a moment.'
        : resp.status === 402
        ? 'AI credits exhausted. Please add credits to continue.'
        : 'AI request failed. Please try again.';
      return json({ error: msg }, status);
    }

    const data = await resp.json();
    const args = data.choices?.[0]?.message?.tool_calls?.[0]?.function?.arguments;
    if (!args) return json({ error: 'AI could not read this image. Try a clearer screenshot.' }, 502);

    return json({ result: JSON.parse(args) });
  } catch (e) {
    console.error('analyze-task1 error:', e);
    return json({ error: 'Something went wrong. Please try again.' }, 500);
  }
});
