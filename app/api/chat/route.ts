import { streamText, convertToModelMessages } from 'ai'
import { createOpenAI } from '@ai-sdk/openai'
import { createGroq } from '@ai-sdk/groq'
import { SYSTEM_PROMPT } from '@/lib/prompt'

export const runtime = 'edge'

function getModel() {
  if (process.env.GROQ_API_KEY) {
    const groq = createGroq({ apiKey: process.env.GROQ_API_KEY })
    return groq('llama-3.3-70b-versatile')
  }

  if (process.env.OPENAI_API_KEY) {
    const openaiClient = createOpenAI({ apiKey: process.env.OPENAI_API_KEY })
    return openaiClient('gpt-4o-mini')
  }

  return null
}

export async function POST(req: Request) {
  const model = getModel()

  if (!model) {
    return new Response(
      JSON.stringify({ error: 'No AI API key configured. Set OPENAI_API_KEY or GROQ_API_KEY in .env.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }

  const { messages } = await req.json()

  const result = streamText({
    model,
    system: SYSTEM_PROMPT,
    // convertToModelMessages is async — must be awaited
    messages: await convertToModelMessages(messages),
    maxTokens: 700,
    temperature: 0.82,
  })

  return result.toUIMessageStreamResponse()
}
