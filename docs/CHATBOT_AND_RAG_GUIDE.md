# GenPixel AI Chatbot & RAG Guide (Plain-English Handbook)

This guide explains how the GenPixel AI Assistant works, what every part does in simple terms, what commands to run when you update your website content, and what you need to do before deploying to production at **₹0 cost**.

---

## 1. How the Chatbot Works (No Jargon)

Normally, an AI model like ChatGPT or Llama only knows general internet knowledge—it does **not** know GenPixel's services, case studies, or rules. If you just ask it about GenPixel, it might guess or invent fake prices.

To solve this, we use **RAG (Retrieval-Augmented Generation)**—which simply means **"Look up our real files first, then answer using only what we found."**

Here is what happens every time a visitor sends a message:

1. **Quick Check (Instant, Free)**:
   - If the visitor just says *"hi"*, *"quit"*, *"/contact"*, or asks for your email/phone, the server replies immediately from your company info without calling any AI.
2. **Cache Check (Saves Your Free Quota)**:
   - If someone already asked that exact question before (or a very similar version of it), the chatbot returns the saved answer immediately—**zero AI tokens used**.
3. **Smart Search (`rag-index.json`)**:
   - Your agency data (`services.ts`, `projects.ts`, `faqs.ts`, `company.ts`, `process.ts`, `industries.ts`, `techStack.ts`) is converted into small searchable cards called **chunks** and stored in `src/data/rag-index.json`.
   - When a visitor asks a question (e.g., *"Have you built any e-commerce sites?"*), the system converts their question into numbers (an **embedding**) and finds the 2 most relevant cards (e.g., `IndustryMart.com` and `E-commerce Development`).
   - If the question has nothing to do with GenPixel (e.g., *"Write me a Python script"*), it stops right here and politely asks them to keep questions focused on GenPixel.
4. **AI Answer (Groq Primary → Gemini Backup)**:
   - The system sends **only** those 2 matching cards + the visitor's question + strict rules (*"Never invent fixed prices; only use the facts provided"*) to **Groq** (fast, free, doesn't train on your data).
   - If Groq is busy or hits a limit, it automatically switches to **Google Gemini** so the visitor still gets an answer.
5. **Lead Capture (Google Sheets)**:
   - When a visitor clicks **Book a Discovery Call** inside the chat, their name, email, and project brief go **directly** to your existing Google Sheets setup (`NEXT_PUBLIC_GOOGLE_SCRIPT_URL`)—never through the AI.

---

## 2. File Map (Where Everything Lives)

| File / Folder | What It Does (Plain English) |
| :--- | :--- |
| `src/data/*.ts` | **Your source of truth** (services, projects, FAQs, company info). Edit these when your business info changes. |
| `scripts/build-rag-index.ts` | Reads `src/data/*.ts` and builds the searchable index file (`src/data/rag-index.json`). |
| `src/data/rag-index.json` | The pre-built searchable memory of your website (~400–500 KB). **Keep this committed in Git.** |
| `src/lib/rag/knowledge-chunks.ts` | Breaks your `src/data/*.ts` files into clean, readable cards. |
| `src/lib/rag/embeddings.ts` | Turns text into number vectors (uses Cloudflare Workers AI if configured, or Gemini `gemini-embedding-001`). |
| `src/lib/rag/knowledge-search.ts` | Searches `rag-index.json` in <2 milliseconds to find the best matching cards. |
| `src/lib/rag/system-prompt.ts` | Holds the strict rules telling the AI not to hallucinate prices or services. |
| `src/lib/rag/response-cache.ts` | Remembers previously asked questions (exact match + similar meaning) so repeat questions use 0 AI calls. |
| `src/lib/rag/quick-replies.ts` | Instant free answers for *"hi"*, *"quit"*, *"/contact"*, and email/phone questions. |
| `src/lib/rag/rate-limit.ts` | Stops spammers from flooding the chat (100 req/10 min locally; 15 req/10 min in production). |
| `src/lib/rag/bot-protection.ts` | Verifies Cloudflare Turnstile in production to block automated bots. |
| `src/lib/rag/ai-streaming.ts` | Talks to Groq (primary) and Gemini (backup) and streams the reply word-by-word. |
| `src/lib/rag/dev-logger.ts` | Prints `[chat-dev]` token & cache stats in your terminal during `npm run dev`. |
| `src/app/api/chat/route.ts` | The main backend endpoint (`POST /api/chat`) connecting all the steps above. |
| `src/components/chat/ChatWidget.tsx` | The chat button, popup window, and Discovery Call form visitors see on the site. |
| `src/components/chat/FormattedMessage.tsx` | Formats AI replies cleanly (bold text, bullet lists, clickable links). |

---

## 3. Essential Commands

### A. Whenever You Update Agency Content (`services.ts`, `projects.ts`, `faqs.ts`, etc.)
Whenever you add a new project, change a service, or update an FAQ, you **must regenerate the RAG index** so the chatbot knows about your changes:

```bash
npm run rag:build
```

> **Tip:** Rebuilding the index also changes its `version` hash automatically, which clears old cached answers so visitors immediately get answers based on your updated data.

### B. Running & Testing Locally
Start the local website and chatbot:
```bash
npm run dev
```
Open `http://localhost:3000` and click the rounded GenPixel button at the bottom-right. Watch your terminal for `[chat-dev]` logs showing:
- `FAST-GREETING` / `FAST-CONTACT` / `FAST-EXIT` → 0 AI calls
- `HIT-EXACT` → Exact repeat question (0 embedding calls, 0 AI calls)
- `HIT-SEMANTIC` → Similar reworded question (0 AI calls)
- `MISS` → Fresh question sent to Groq/Gemini, with exact `in`, `out`, and `total` token counts

### C. Before Committing or Deploying
Run these three checks to make sure there are zero lint, TypeScript, or build errors:
```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## 4. Everything Needed Before Production Launch (₹0 Checklist)

### Step 1: Prepare Your Free Accounts & Keys
| Env Variable | Required? | Where to Get It (Free, No Card) |
| :--- | :--- | :--- |
| `GROQ_API_KEY` | **Yes** | [console.groq.com/keys](https://console.groq.com/keys) |
| `GEMINI_API_KEY` | **Yes** | [aistudio.google.com](https://aistudio.google.com) (Keep on Free tier) |
| `NEXT_PUBLIC_GOOGLE_SCRIPT_URL` | **Yes** | Already configured for your Google Sheets Leads |
| `UPSTASH_REDIS_REST_URL` & `TOKEN` | **Recommended** | [console.upstash.com](https://console.upstash.com) (Create a free Redis DB so rate limiting & caching work across serverless instances) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY` | **Recommended** | Cloudflare Dashboard → Turnstile (blocks spam bots for free) |
| `CLOUDFLARE_ACCOUNT_ID` & `CLOUDFLARE_API_TOKEN` | Optional | Cloudflare Dashboard → Workers AI (if omitted, uses `GEMINI_API_KEY` for embeddings) |

### Step 2: Deploy to a Commercial-Friendly Free Host
- **Important:** Do **not** deploy an agency business website on **Vercel Hobby**, because Vercel's Hobby Terms of Service only allow non-commercial personal projects.
- **Recommended ₹0 Host:** **Netlify Free** (allows commercial agency websites, includes 300 credits/month).
  1. Merge your `feat/ai-rag-chatbot` branch into `main` (and make sure `src/data/rag-index.json` is committed).
  2. Connect your GitHub repository to **Netlify**.
  3. Add all your `.env.local` keys into **Netlify → Site configuration → Environment variables**.
  4. Deploy and test the live chat + Discovery Call form.

---

## 5. Routine Maintenance Workflow

Whenever you want to update what the chatbot knows:
1. Edit the relevant file in `src/data/` (for example, add a new project in `src/data/projects.ts`).
2. Run `npm run rag:build` locally.
3. Test locally with `npm run dev`.
4. Commit the updated `src/data/*` and `src/data/rag-index.json` files and push to deploy.
