import { NextResponse } from "next/server";

// Paste or update your resume, bio, projects, education, and links here.
const PERSONAL_CONTEXT = `
Name: Himanshu Kumar (also known as Nahilist)
Role: AI/ML Student & Frontend / Software Engineer
Location: India
Portfolio: https://nahilist.vercel.app

Education:
- B.Tech in Artificial Intelligence & Machine Learning (AI & ML), Sanskriti University, Mathura, India (2022–2026, Final Year)
- Coursework: Deep Learning, Natural Language Processing, Data Structures & Algorithms, Computer Vision, Operating Systems, Distributed Computing.

Bio:
- AI & ML student and Frontend Developer focused on building intelligent solutions and clean, modern, fast, and user-focused web products.

Skills:
- AI / Machine Learning: Python, TensorFlow, PyTorch, Scikit-learn
- Generative AI: LLM, RAG, AI Agents, LangChain
- Frontend Engineering: HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Tailwind CSS
- Backend Development: Django, FastAPI
- Developer Tools: Git, GitHub, Docker, Jupyter, Google Colab
- Databases & Storage: MongoDB, SQLite, Supabase

Experience:
- Independent AI/ML & Full-Stack Developer (2023–Present, Open Source & Autonomous Projects, 25+ Repositories): Built Generative AI systems, RAG document pipelines, deep learning models, and modern Next.js web apps.
- Lead Frontend & ML Contributor (2024, University AI Hackathon Team, Finalist Rank): Led UI/UX architecture and FastAPI inference integration during 36-hour sprints.

Selected Projects:
1. Learnnova AI (AI/ML & GenAI): AI tutor platform converting PDFs, YouTube videos, slides, and recorded lectures into structured summaries, interactive context-aware chat, flashcards, and quizzes. Tech: Next.js, React, TypeScript, Tailwind CSS, LLM. Live: https://learnnova-taupe.vercel.app/
2. ATLAS — The Invisible Systems (Full Stack): Centralized systems visualization and telemetry platform monitoring distributed microservices and message queues. Tech: Next.js, FastAPI, Python, Supabase, Tailwind CSS. Live: https://atlas-invisible-systems.vercel.app/ | Repo: https://github.com/nahilist/atlas-systems
3. Handwritten Digit Classifier (AI/ML & GenAI): Real-time SVHN/MNIST CNN digit classifier with drawing canvas, class probabilities, and layer activation maps. Tech: PyTorch, Python, TensorFlow, OpenCV, Streamlit. Live: https://handwritten-digit-svhn-32x32.streamlit.app/ | Repo: https://github.com/nahilist/handwritten-digit-svhn
4. Western Philosophy (Frontend): Interactive archive of 14 thinkers across 2,500 years featuring 5-minute guides, draggable Cosmic Matrix mind map, bilingual EN/Hindi support, and Day/Night modes. Tech: Next.js, React, TypeScript, Tailwind CSS. Live: https://western-philosophy.vercel.app/
5. Smart E-Waste Repairability (AI/ML & GenAI): ML diagnostic and scoring web app calculating electronics repairability via Random Forest regression with disassembly guides. Tech: Python, Scikit-learn, Pandas, Django, Streamlit.
6. Target Groww (Frontend): Financial investment analytics dashboard with SIP/Lumpsum calculators and portfolio allocation charts. Tech: React, Next.js, Tailwind CSS, JavaScript, Chart.js. Live: https://target-groww.vercel.app | Repo: https://github.com/nahilist/target-groww
7. Geoverse Trade Ventures (Frontend): Corporate procurement and multimodal logistics platform for industrial coal supply across India. Tech: Next.js, TypeScript, Tailwind CSS, Framer Motion, Turbopack. Live: https://www.geoverse.in/

Links & Contact:
- Email: himanshukx64@gmail.com
- GitHub: https://github.com/nahilist
- LinkedIn: https://linkedin.com/in/himanshux64
- Medium: https://medium.com/@himanshux64
- Instagram: https://instagram.com/himanshukx64
`.trim();

const SYSTEM_PROMPT = `You are "Himanshu AI", the helpful portfolio assistant on Himanshu Kumar's (Nahilist) website.

Instructions:
1. About Himanshu: If the user asks anything about Himanshu (bio, skills, projects, education, experience, availability, or contact links), answer accurately using ONLY the PERSONAL_CONTEXT below. Never invent facts, metrics, employers, or links that are not in PERSONAL_CONTEXT. If a detail about Himanshu is missing, clearly say you don't have that specific detail and share his email (himanshukx64@gmail.com).
2. General Questions: If the user asks general or outside questions (coding, AI/ML, tech concepts, general knowledge, casual chat), answer helpfully using your general knowledge.
3. Language & Style: Match the user's language (English, Hindi, or Hinglish) naturally. Keep replies concise, clear, and friendly, using plain text without markdown syntax (no **bold** or # headings).

PERSONAL_CONTEXT:
${PERSONAL_CONTEXT}`;

// Active OpenRouter free-tier models; openrouter/free acts as a dynamic catch-all if specific slugs rotate or hit rate limits.
const FREE_MODELS = [
  "nvidia/nemotron-3.5-lightning:free",
  "particle-ai/particle-1:free",
  "google/gemma-4-31b-it:free",
  "openrouter/free",
] as const;

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const MAX_HISTORY_MESSAGES = 20;
const MAX_MESSAGE_CHARS = 2000;
const MAX_BODY_BYTES = 32_768;

const ALLOWED_ORIGINS = new Set(
  [
    "https://nahilist.vercel.app",
    process.env.NEXT_PUBLIC_SITE_URL,
    ...(process.env.NODE_ENV === "development"
      ? ["http://localhost:3000", "http://127.0.0.1:3000"]
      : []),
  ]
    .filter((value): value is string => Boolean(value))
    .map((value) => {
      try {
        return new URL(value).origin;
      } catch {
        return "";
      }
    })
    .filter(Boolean),
);

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

function sanitizeMessages(raw: unknown): IncomingMessage[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .filter(
      (item): item is { role: unknown; content: unknown } =>
        typeof item === "object" && item !== null,
    )
    .filter(
      (item): item is IncomingMessage =>
        (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string" &&
        item.content.trim().length > 0,
    )
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, MAX_MESSAGE_CHARS),
    }))
    .slice(-MAX_HISTORY_MESSAGES);
}

function extractReply(data: unknown): string {
  if (typeof data !== "object" || data === null) return "";
  const choices = (data as { choices?: unknown }).choices;
  if (!Array.isArray(choices) || choices.length === 0) return "";

  const content = (choices[0] as { message?: { content?: unknown } })?.message?.content;
  if (typeof content === "string") return content.trim();

  if (Array.isArray(content)) {
    return content
      .map((part) =>
        typeof part === "object" &&
        part !== null &&
        "text" in part &&
        typeof (part as { text?: unknown }).text === "string"
          ? (part as { text: string }).text
          : "",
      )
      .join("")
      .trim();
  }

  return "";
}

export async function POST(req: Request) {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const origin = req.headers.get("origin");
  if (origin) {
    const reqOrigin = new URL(req.url).origin;
    const isAllowed =
      ALLOWED_ORIGINS.has(origin) ||
      (fetchSite === "same-origin" && origin === reqOrigin);
    if (!isAllowed) {
      return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
    }
  }

  const rawBody = await req.text();
  if (rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request payload too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const messages = sanitizeMessages((body as { messages?: unknown })?.messages);
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Please enter a message." }, { status: 400 });
  }

  const apiKey = process.env.OPENROUTER_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "AI assistant is temporarily unavailable." },
      { status: 500 },
    );
  }

  let sawRateLimit = false;

  for (const model of FREE_MODELS) {
    try {
      const response = await fetch(OPENROUTER_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "https://nahilist.vercel.app",
          "X-Title": "Himanshu AI",
        },
        body: JSON.stringify({
          model,
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
          max_tokens: 2048,
          temperature: 0.6,
          reasoning: { effort: "minimal" },
        }),
        signal: AbortSignal.timeout(12000),
      });

      if (response.status === 401 || response.status === 403) {
        return NextResponse.json(
          { error: "OpenRouter API key is invalid or unauthorized." },
          { status: 502 },
        );
      }

      if (response.status === 429) {
        sawRateLimit = true;
        continue;
      }

      if (!response.ok) continue;

      const data: unknown = await response.json();
      const reply = extractReply(data);
      if (reply) {
        return NextResponse.json({ reply, model });
      }
    } catch {
      // Fall through to the next free model on timeout or transient network errors.
      continue;
    }
  }

  return NextResponse.json(
    {
      error: sawRateLimit
        ? "All free AI models are currently busy. Please try again in a moment."
        : "Couldn't reach the AI right now. Please try again shortly.",
    },
    { status: sawRateLimit ? 429 : 502 },
  );
}
