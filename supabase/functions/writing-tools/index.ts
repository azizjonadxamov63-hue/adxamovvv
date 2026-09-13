import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');

type Action = 'paraphrase' | 'check-ideas' | 'generate-ideas';

const paraphraseSchema = {
  type: 'object',
  properties: {
    overallVerdict: { type: 'string', enum: ['excellent', 'good', 'needs_work'] },
    summary: { type: 'string' },
    scores: {
      type: 'object',
      properties: {
        meaning: { type: 'number' },
        grammar: { type: 'number' },
        vocabulary: { type: 'number' },
        structure: { type: 'number' },
      },
      required: ['meaning', 'grammar', 'vocabulary', 'structure'],
    },
    criteria: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          verdict: { type: 'string', enum: ['good', 'weak', 'poor'] },
          feedback: { type: 'string' },
        },
        required: ['name', 'verdict', 'feedback'],
      },
    },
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
    betterVocabulary: {
      type: 'array',
      items: {
        type: 'object',
        properties: { instead_of: { type: 'string' }, use: { type: 'string' } },
        required: ['instead_of', 'use'],
      },
    },
    modelParaphrase: { type: 'string' },
  },
  required: ['overallVerdict', 'summary', 'scores', 'criteria', 'corrections', 'betterVocabulary', 'modelParaphrase'],
};

const checkIdeasSchema = {
  type: 'object',
  properties: {
    questionType: { type: 'string' },
    summary: { type: 'string' },
    ideas: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          idea: { type: 'string' },
          rating: { type: 'string', enum: ['good', 'weak', 'not_relevant'] },
          why: { type: 'string' },
          improved: { type: 'string' },
        },
        required: ['idea', 'rating', 'why', 'improved'],
      },
    },
    organisation: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          step: { type: 'string' },
          content: { type: 'string' },
        },
        required: ['step', 'content'],
      },
    },
    advice: { type: 'array', items: { type: 'string' } },
  },
  required: ['questionType', 'summary', 'ideas', 'organisation', 'advice'],
};

const generateIdeasSchema = {
  type: 'object',
  properties: {
    questionType: { type: 'string' },
    structureNote: { type: 'string' },
    ideas: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          mainIdea: { type: 'string' },
          explanation: { type: 'string' },
          example: { type: 'string' },
          result: { type: 'string' },
        },
        required: ['label', 'mainIdea', 'explanation', 'example', 'result'],
      },
    },
    vocabulary: { type: 'array', items: { type: 'string' } },
    outline: { type: 'array', items: { type: 'string' } },
  },
  required: ['questionType', 'structureNote', 'ideas', 'vocabulary', 'outline'],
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

    const { action, topic, text } = await req.json() as {
      action: Action; topic?: string; text?: string;
    };

    if (!topic || topic.trim().length < 10) {
      return json({ error: 'Please enter a full IELTS Writing Task 2 topic.' }, 400);
    }

    let system = '';
    let user = '';
    let schema: unknown = null;
    let fnName = '';

    if (action === 'paraphrase') {
      if (!text || text.trim().length < 10) return json({ error: 'Please write your paraphrase first.' }, 400);
      fnName = 'submit_paraphrase_feedback';
      schema = paraphraseSchema;
      system = `You are a certified IELTS Writing examiner. A student paraphrases an IELTS Writing Task 2 question (as they would in an essay introduction).
Evaluate the paraphrase on four things: MEANING (does it keep the exact meaning of the original question, no added/lost ideas), GRAMMAR (accuracy), VOCABULARY (synonym choice, collocation, no awkward or wrong synonyms), STRUCTURE (sentence structure changed, not just words swapped).
Score each 0-10 honestly. List concrete corrections taken from the student's own words. Suggest better word choices actually usable here. End with one band 8+ model paraphrase of the topic. Output ONLY valid JSON matching the schema.`;
      user = `Original Task 2 topic:\n"""\n${topic}\n"""\n\nStudent's paraphrase:\n"""\n${text}\n"""`;
    } else if (action === 'check-ideas') {
      if (!text || text.trim().length < 10) return json({ error: 'Please write your ideas first.' }, 400);
      fnName = 'submit_idea_feedback';
      schema = checkIdeasSchema;
      system = `You are a certified IELTS Writing examiner. Identify the Task 2 question type (opinion/agree-disagree, discussion, advantages-disadvantages, problem-solution, two-part question, etc.).
Split the student's notes into their separate ideas. Rate EACH idea "good", "weak" or "not_relevant" and briefly explain why (relevance to the exact question, developability, specificity). Give an improved version of each idea.
Then show how to ORGANISE the ideas in order using steps such as Main Idea -> Explanation -> Example -> Result, adapted to the detected question type. Keep it practical and concise. Output ONLY valid JSON matching the schema.`;
      user = `Task 2 topic:\n"""\n${topic}\n"""\n\nStudent's own ideas:\n"""\n${text}\n"""`;
    } else if (action === 'generate-ideas') {
      fnName = 'submit_generated_ideas';
      schema = generateIdeasSchema;
      system = `You are an IELTS Writing Task 2 coach. Identify the exact question type and adapt the essay structure to it (opinion, discussion, advantages/disadvantages, problem-solution, two-part question, etc.).
Generate 3-4 high-quality, directly relevant ideas for the EXACT question asked. For each idea give: mainIdea, explanation, a specific realistic example, and the result/consequence. Label them so the logical order is clear (e.g. "Idea 1 - Body 1", "Idea 2 - Body 2", or "Advantage 1"/"Disadvantage 1" as suits the type).
Add 8-12 topic-specific vocabulary items and a short paragraph-by-paragraph outline (introduction, bodies, conclusion). Output ONLY valid JSON matching the schema.`;
      user = `Task 2 topic:\n"""\n${topic}\n"""`;
    } else {
      return json({ error: 'Unknown action.' }, 400);
    }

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
          { role: 'user', content: user },
        ],
        tools: [{
          type: 'function',
          function: { name: fnName, description: 'Submit the result', parameters: schema },
        }],
        tool_choice: { type: 'function', function: { name: fnName } },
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
    if (!args) return json({ error: 'AI returned an invalid response. Please try again.' }, 502);

    return json({ result: JSON.parse(args) });
  } catch (e) {
    console.error('writing-tools error:', e);
    return json({ error: 'Something went wrong. Please try again.' }, 500);
  }
});
