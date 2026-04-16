# Eldrex Bergavera — AI Portfolio

An interactive AI-powered portfolio built with Next.js and the Vercel AI SDK.
Visitors chat directly with an AI avatar that knows everything about Eldrex's
work, projects, and services.

---

## Stack

- **Framework**: Next.js 14 (App Router, Server Components)
- **AI**: Vercel AI SDK v3 — OpenAI GPT-4o-mini (or Groq Llama-3.1-70B)
- **Animation**: Framer Motion (spring physics, isolated perpetual loops)
- **Styling**: Tailwind CSS v3 + Geist font
- **Deployment**: Vercel (edge functions for streaming)

---

## Quick Start

### 1. Install dependencies

```bash
cd eldrex-portfolio
npm install
```

### 2. Configure your AI provider

Copy `.env.example` to `.env.local` and add your key:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```env
# Option A — OpenAI (recommended for quality)
OPENAI_API_KEY=sk-...

# Option B — Groq (free tier, very fast)
# GROQ_API_KEY=gsk_...
```

**Get keys:**
- OpenAI: https://platform.openai.com/api-keys
- Groq (free): https://console.groq.com

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Set your `OPENAI_API_KEY` (or `GROQ_API_KEY`) in the Vercel project environment
variables dashboard, then redeploy.

## Deploy to Render

1. Push repo to GitHub
2. Create a new Web Service on Render
3. Build command: `npm install && npm run build`
4. Start command: `npm start`
5. Add env var `OPENAI_API_KEY` in the Render dashboard

---

## Customization

| File | What to change |
|------|----------------|
| `lib/prompt.ts` | All AI knowledge — add projects, update experience |
| `components/Avatar.tsx` | SVG face design, animations, size |
| `components/SuggestionChips.tsx` | The quick-start chip labels |
| `app/globals.css` | Color tokens, typography |
| `tailwind.config.ts` | Animation keyframes, extend colors |
| `app/layout.tsx` | Page metadata / SEO |

---

## Project Structure

```
eldrex-portfolio/
├── app/
│   ├── api/chat/route.ts    ← Vercel AI SDK streaming endpoint
│   ├── globals.css          ← Design tokens, markdown styles, SVG animations
│   ├── layout.tsx           ← Metadata, font setup
│   └── page.tsx             ← Server component entry
├── components/
│   ├── Avatar.tsx           ← Animated SVG character (isolated perpetual motion)
│   ├── ChatInterface.tsx    ← Main layout + useChat logic
│   ├── MessageBubble.tsx    ← Markdown-rendered message bubbles
│   └── SuggestionChips.tsx  ← Quick-start clickable chips
├── lib/
│   └── prompt.ts            ← Full AI system prompt / knowledge base
├── .env.example
├── vercel.json
└── tailwind.config.ts
```

---

Built with Claude Code.
