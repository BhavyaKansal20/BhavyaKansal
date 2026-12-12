import { projectsData, type Project } from "../data/projects";

// Dynamically rank projects by quality signals
function rankProjects(projects: Project[]): Project[] {
  return [...projects]
    .map((p) => {
      let score = 0;
      if (p.liveUrl) score += 3;
      if (p.featured) score += 2;
      score += Math.min(p.metrics?.length || 0, 4);
      score += Math.min(p.features?.length || 0, 5) * 0.5;
      score += Math.min(p.techStack?.length || 0, 6) * 0.3;
      // Boost for high accuracy metrics
      for (const m of p.metrics || []) {
        const num = parseFloat(m.value);
        if (!isNaN(num) && num > 80) score += 1;
      }
      return { project: p, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((e) => e.project);
}

function buildDynamicProjectContext(): string {
  const ranked = rankProjects(projectsData);
  return ranked
    .map((p, i) => {
      const live = p.liveUrl ? ` | LIVE: ${p.liveUrl}` : "";
      const metrics = (p.metrics || [])
        .map((m) => `${m.label}: ${m.value}`)
        .join(", ");
      return `${i + 1}. ${p.title} — ${p.description} [${p.tags.join(", ")}]${live}${metrics ? ` | Metrics: ${metrics}` : ""}`;
    })
    .join("\n");
}

// Resume context for AI assistant
const RESUME_CONTEXT = `PERSONAL INFORMATION & CONTACT:
Name: Bhavya Kansal
Role: Multidisciplinary AI Researcher & Developer | Generative AI in Healthcare & Robotics | LLMs & Agentic Frameworks
Education: B.E. in Data Science & Artificial Intelligence at Thapar Institute of Engineering & Technology (TIET), Patiala (2026-Present); Diploma in Computer Science Engineering at Thapar Polytechnic College (Aug 2023-Jun 2026)
Primary Email: kansalbhavya27@gmail.com
Secondary Email: kansalbhavya20@icloud.com
LinkedIn: linkedin.com/in/kansal20
GitHub: github.com/BhavyaKansal20
Google Developer: g.dev/kansalbhavya20
Portfolio: bhavyakansal.dev
Location: Patiala, Punjab, India
PROFESSIONAL SUMMARY:
Multidisciplinary AI researcher and developer focused on Generative AI, healthcare intelligence, computer vision, robotics, and agentic systems. Works across the entire engineering lifecycle — from exploring research ideas and designing ML architectures to building, integrating, deploying, and evaluating real-world AI applications. Founder of MultiModex AI (building an AI workforce for businesses) and General Secretary of Code Metrics Research Society at TIET.
WORK & LEADERSHIP EXPERIENCE:
1. General Secretary — CODE METRICS Research Society, TIET (2026 - Present)
   - Operating under CSED and DORSP at Thapar Institute of Engineering & Technology
   - Oversees society operations and coordinates 4 departments (Research, Tech, Marketing & PR, Media & Design)
   - Collaborates with faculty leadership including Dr. Prashant Singh Rana (President, Associate Professor & Associate Head, CSED) and Ishan Jindal Sir, and VP Himanshu Gautam
   - Main student lead collaborator for TICSR (Thapar International Conference for Student Research)
2. AI/ML Developer & Research Intern — IIT Ropar × NIELIT Ropar (Jan 2026 - Jul 2026, 26 weeks, Grade S 90/100)
   - Worked on applied AI and ML across computer vision, healthcare applications, deep learning, image processing, gesture recognition, and intelligent software systems
3. Summer Trainee (Python, AI/ML & Cybersecurity) — Thapar Polytechnic College (Jun 2025 - Aug 2025, 6 weeks)
RESEARCH & TECHNICAL INTERESTS:
01 Generative AI & LLMs (RAG, multimodal models, prompt engineering, agentic workflows)
02 AI in Healthcare (medical imaging, diabetic retinopathy grading, disease-risk prediction, explainable AI)
03 Computer Vision & Deep Learning (visual recognition, classification, image restoration, neural architectures)
04 Robotics & Intelligent Systems (robotic simulation, kinematics, motion planning, control systems, perception)
05 Agentic & Multimodal AI (multi-modal tool orchestration and autonomous workflows)
06 Explainable & Responsible AI (model interpretability, evaluation, uncertainty, transparency)
PROJECT PORTFOLIO:
1. Healthy AI — Medical AI platform spanning heart disease, diabetes risk, and 91.62% 4-class tumor MRI classification (Live on Render)
2. ChromaCrystal UHD — FastAPI pipeline (DDColor + GFPGAN + Real-ESRGAN), 83% latency cut (15s -> 2.5s), 30s -> 0s cached model load, Next.js 15 UI (Live on Hugging Face Spaces)
3. Aagni AI — Sovereign multimodal AI assistant across Telegram (@AagniAIbot) and Web (Next.js + PostgreSQL/Prisma + Sarvam AI)
4. SignLang AI — Sign language recognition system (99.9% LSTM val accuracy)
5. DeepFake Scanner — Multimodal image, video, and voice deepfake detection
6. RetiNex AI — Diabetic Retinopathy Detection with GradCAM explainability
MILESTONES & CERTIFICATIONS:
- SIH Internal Hackathon: 2x Second Runner-Up & Recognized Organizer Volunteer
- IIT Ropar x NIELIT Ropar: 6-Month Applied AI Research Internship (Grade S, 90/100)
- Special Invite VIP Guest Delegate at AI Impact Summit Delhi 2026 (Indian Govt | Ministry of Education | MeitY)
- VIP Guest Delegate at Convergence India Expo 2026
- IBM: Introduction to Large Language Models (ALM-COURSE_4058915)
- Cisco: Python Essentials 1 (Issued Jan 22, 2026, Credly Verified)
- ThinkNEXT: Basics of Artificial Intelligence (Issued Sep 23, 2025, Grade A)
`;

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
}

interface OpenRouterResponse {
  choices?: Array<{
    message?: {
      content?: string | Array<{ type?: string; text?: string }>;
    };
  }>;
}

type KnowledgeChunk = {
  id: string;
  title: string;
  period: "past" | "current" | "future" | "foundation";
  tags: string[];
  content: string;
};

const PERSONAL_KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: "identity-core",
    title: "Identity and Core Positioning",
    period: "foundation",
    tags: ["about", "summary", "identity", "profile", "multimodex"],
    content:
      "Bhavya Kansal is a multidisciplinary AI researcher and developer focused on Generative AI, healthcare intelligence, computer vision, robotics, and agentic systems. He founded MultiModex AI and serves as General Secretary of Code Metrics Research Society at TIET.",
  },
  {
    id: "research-interests",
    title: "Research and Technical Interests",
    period: "current",
    tags: ["research", "interests", "llm", "healthcare", "robotics", "xai", "multimodal"],
    content:
      "Bhavya researches across 6 core disciplines: Generative AI & LLMs (RAG, prompt engineering, agentic workflows), AI in Healthcare (diabetic retinopathy grading, medical imaging, explainable AI), Computer Vision & Deep Learning, Robotics & Intelligent Systems (simulation, kinematics, motion planning), Agentic & Multimodal AI, and Explainable & Responsible AI.",
  },
  {
    id: "code-metrics-leadership",
    title: "Code Metrics Research Society Leadership",
    period: "current",
    tags: ["leadership", "code metrics", "general secretary", "ticsr", "tiet", "csed", "dorsp"],
    content:
      "General Secretary of CODE METRICS Research Society at TIET (operating under CSED & DORSP), coordinating 4 departments (Research, Tech, Marketing & PR, Media & Design), collaborating with faculty leaders Dr. Prashant Singh Rana and Ishan Jindal Sir alongside VP Himanshu Gautam, and contributing to the TICSR international hybrid conference.",
  },
  {
    id: "iit-ropar-internship",
    title: "IIT Ropar & NIELIT Internship",
    period: "past",
    tags: ["past", "timeline", "education", "internship", "experience", "iit", "ropar"],
    content:
      "Completed a 6-month AI/ML Developer & Research Internship at IIT Ropar x NIELIT Ropar (Jan-Jul 2026, Grade S 90/100), working across computer vision, healthcare AI, deep learning, image restoration (ChromaCrystal UHD), gesture recognition, and deployment workflows.",
  },
  {
    id: "milestones-certifications",
    title: "Milestones, Summits & Certifications",
    period: "current",
    tags: ["achievements", "sih", "summit", "convergence", "ibm", "cisco", "thinknext", "certifications"],
    content:
      "2x Second Runner-Up & Volunteer Organizer at SIH Internal Hackathon; VIP Guest Delegate at AI Impact Summit Delhi 2026 (Indian Govt / Ministry of Education / MeitY) and Convergence India Expo 2026. Certified in IBM Introduction to LLMs, Cisco Python Essentials 1 (Jan 2026), and ThinkNEXT Basics of AI (Sep 2025).",
  },
  {
    id: "projects-signature",
    title: "Signature Projects",
    period: "foundation",
    tags: ["projects", "portfolio", "build", "systems", "best", "top"],
    content: `Bhavya's projects ranked by quality and impact:\n${buildDynamicProjectContext()}`,
  },
  {
    id: "assistant-capabilities",
    title: "Assistant Capabilities",
    period: "foundation",
    tags: ["assistant", "chatbot", "links", "actions", "automation"],
    content:
      "AAGNI AI can answer detailed questions, share clickable links, open Bhavya's profiles, compose email actions, navigate portfolio sections, and help with collaboration or resume requests.",
  },
];

type GithubRepoSnapshot = {
  name: string;
  description: string;
  language: string;
  stars: number;
  updatedAt: string;
  url: string;
  homepage: string;
};

type GithubCache = {
  timestamp: number;
  profileSummary: string;
};

const GITHUB_CACHE_KEY = "portfolio_github_snapshot_v1";
const GITHUB_CACHE_TTL_MS = 12 * 60 * 60 * 1000;

function safeDateLabel(iso: string): string {
  if (!iso) return "recently";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "recently";
  return d.toISOString().slice(0, 10);
}

function parseRepoSnapshot(data: unknown): GithubRepoSnapshot[] {
  if (!Array.isArray(data)) return [];
  return data
    .filter((item) => item && typeof item === "object")
    .slice(0, 8)
    .map((repo) => {
      const r = repo as Record<string, unknown>;
      return {
        name: String(r.name || ""),
        description: String(r.description || "No description"),
        language: String(r.language || "Mixed"),
        stars: Number(r.stargazers_count || 0),
        updatedAt: String(r.pushed_at || r.updated_at || ""),
        url: String(r.html_url || ""),
        homepage: String(r.homepage || ""),
      };
    })
    .filter((repo) => repo.name && repo.url);
}

async function fetchLiveGithubSnapshot(): Promise<string> {
  if (typeof window === "undefined") return "";

  try {
    const cachedRaw = localStorage.getItem(GITHUB_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as GithubCache;
      if (Date.now() - cached.timestamp < GITHUB_CACHE_TTL_MS && cached.profileSummary) {
        return cached.profileSummary;
      }
    }
  } catch (error) {
    console.warn("GitHub snapshot cache read failed", error);
  }

  try {
    const response = await fetch("https://api.github.com/users/BhavyaKansal20/repos?per_page=20&sort=updated");
    if (!response.ok) return "";

    const raw = await response.json();
    const repos = parseRepoSnapshot(raw);
    if (repos.length === 0) return "";

    const summary = repos
      .map((repo, idx) => {
        const live = repo.homepage ? ` | Live: ${repo.homepage}` : "";
        return `${idx + 1}. ${repo.name} (${repo.language}, ${repo.stars} stars, updated ${safeDateLabel(repo.updatedAt)}) - ${repo.description}${live}`;
      })
      .join("\n");

    const payload: GithubCache = {
      timestamp: Date.now(),
      profileSummary: summary,
    };

    localStorage.setItem(GITHUB_CACHE_KEY, JSON.stringify(payload));
    return summary;
  } catch (error) {
    console.warn("Unable to fetch live GitHub snapshot", error);
    return "";
  }
}

const PERIOD_BOOST: Record<KnowledgeChunk["period"], number> = {
  past: 0,
  current: 0,
  future: 0,
  foundation: 0,
};

function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1);
}

function inferPeriodBoost(query: string): Record<KnowledgeChunk["period"], number> {
  const q = query.toLowerCase();
  const boost = { ...PERIOD_BOOST };

  if (/\b(old|previous|past|before|history|earlier|pehle|purani?)\b/.test(q)) boost.past += 2;
  if (/\b(current|now|present|ongoing|abhi|taji|latest|recent|new)\b/.test(q)) boost.current += 2;
  if (/\b(future|next|roadmap|plan|goal|karunga|will do)\b/.test(q)) boost.future += 2;
  if (/\b(a\s*to\s*z|complete|all|everything|110|full profile)\b/.test(q)) {
    boost.foundation += 1;
    boost.current += 1;
    boost.past += 1;
    boost.future += 1;
  }

  return boost;
}

function retrieveKnowledge(query: string, limit = 6): KnowledgeChunk[] {
  const terms = tokenize(query);
  const periodBoost = inferPeriodBoost(query);

  const ranked = PERSONAL_KNOWLEDGE_BASE.map((chunk) => {
    const haystack = `${chunk.title} ${chunk.content} ${chunk.tags.join(" ")}`.toLowerCase();
    let score = periodBoost[chunk.period];

    for (const term of terms) {
      if (haystack.includes(term)) score += 1;
      if (chunk.tags.some((tag) => tag.includes(term))) score += 1;
    }

    return { chunk, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.chunk);

  return ranked.length > 0 ? ranked : PERSONAL_KNOWLEDGE_BASE.slice(0, limit);
}

function buildRagContext(query: string): string {
  return retrieveKnowledge(query)
    .map((chunk, index) => `${index + 1}. [${chunk.period.toUpperCase()}] ${chunk.title}: ${chunk.content}`)
    .join("\n");
}

// Fallback responses for common queries when AI fails
const fallbackResponses: Record<string, string> = {
  "work style": "I work in a research-driven but execution-focused way, validating models with metrics and shipping robust systems with practical deployment constraints in mind.",
  "experience": "I completed summer training in Python, AI/ML, and cybersecurity at Thapar Polytechnic College, followed by AI/ML internship training at IIT Ropar and NIELIT Ropar focused on applied machine learning, experimentation, and deployment-ready implementations.",
  "skills": "I primarily work with Python, PyTorch, TensorFlow, scikit-learn, OpenCV, NumPy, Pandas, FastAPI, Flask, React, Next.js, and cloud platforms like Supabase, Firebase, and Vercel, along with applied automation and multimodal AI pipelines.",
  "education": "I completed my Diploma in Computer Science Engineering at Thapar Polytechnic College (2023-2026), completed summer training in Python, AI/ML, and cybersecurity, completed AI/ML intern training at IIT & NIELIT Ropar, and am pursuing B.Tech in DSAI at Thapar Institute (2026-2029).",
  "projects": "My key projects include Healthy AI, ChromaCrystal UHD, SignLang AI, DeepFake Scanner, ML House Price Prediction, RetiNex AI, Machine Learning, Deep Learning, Datasets, AAGNI Assistant, Immutable Doc-Verify, and NeuroLock AI.",
  "contact": "You can reach Bhavya at [kansalbhavya27@gmail.com](mailto:kansalbhavya27@gmail.com) or [kansalbhavya20@icloud.com](mailto:kansalbhavya20@icloud.com), connect on [LinkedIn](https://www.linkedin.com/in/kansal20), or visit [GitHub](https://github.com/BhavyaKansal20).",
  "achievements": "Bhavya is a 2x Second Runner-Up & Volunteer Organizer at SIH Internal Hackathon, completed a 6-month AI/ML research internship at IIT Ropar x NIELIT (Grade S), and attended AI Impact Summit Delhi 2026 and Convergence India Expo 2026 as a VIP guest delegate.",
  "leadership": "Bhavya serves as General Secretary of CODE METRICS Research Society at TIET (under CSED & DORSP), overseeing 4 departments and contributing to the TICSR international conference, alongside founding MultiModex AI.",
  "research": "Bhavya explores Generative AI & LLMs, AI in Healthcare, Computer Vision & Deep Learning, Robotics & Intelligent Systems, Agentic & Multimodal AI, and Explainable AI.",
  "availability": "Bhavya is open to AI/ML internships, deep-tech research collaborations, and applied AI engineering opportunities.",
  "text": "You can reach Bhavya via [kansalbhavya27@gmail.com](mailto:kansalbhavya27@gmail.com) or [LinkedIn](https://www.linkedin.com/in/kansal20).",
  "contact information": "Feel free to reach out via [kansalbhavya27@gmail.com](mailto:kansalbhavya27@gmail.com) or connect on [LinkedIn](https://www.linkedin.com/in/kansal20).",
};

const fallbackPatterns: Array<{ test: RegExp; value: string }> = [
  {
    test: /\b(research|interest|robotics|healthcare|llm|generative|agentic|explainable)\b/i,
    value:
      "Bhavya's research focuses on **Generative AI & LLMs**, **AI in Healthcare**, **Computer Vision**, **Robotics & Intelligent Systems**, **Agentic & Multimodal AI**, and **Explainable AI**.\n<<ACTIONS>> goto:research <</ACTIONS>>",
  },
  {
    test: /\b(code metrics|general secretary|society|ticsr|leadership)\b/i,
    value:
      "Bhavya serves as **General Secretary of CODE METRICS Research Society** at TIET (under CSED & DORSP), overseeing 4 departments and collaborating with faculty leadership on TICSR.\n<<ACTIONS>> goto:timeline <</ACTIONS>>",
  },
  {
    test: /\b(skill|skills|tech stack|technolog|framework|tools)\b/i,
    value:
      "Bhavya works across **Python, PyTorch, TensorFlow, Scikit-learn, OpenCV, MediaPipe, FastAPI, Flask, Next.js 15, React, PostgreSQL/Prisma, Docker**, and Google Cloud / Hugging Face Spaces.",
  },
  {
    test: /\b(project|projects|built|build|healthy|chromacrystal|aagni|retinex|signlang|deepfake)\b/i,
    value:
      "Flagship systems include **Healthy AI** (91.62% 4-class tumor MRI accuracy), **ChromaCrystal UHD** (83% latency cut on DDColor + GFPGAN + Real-ESRGAN), **Aagni AI** (Sarvam AI multimodal assistant), **SignLang AI**, **DeepFake Scanner**, and **RetiNex AI**.\n<<ACTIONS>> goto:projects <</ACTIONS>>",
  },
  {
    test: /\b(education|study|college|diploma|btech|degree|tiet|thapar)\b/i,
    value:
      "Bhavya is pursuing **B.E. in Data Science & AI at Thapar Institute of Engineering & Technology (TIET)** after completing his Diploma in CSE at Thapar Polytechnic College.",
  },
  {
    test: /\b(contact|reach|email|linkedin|github)\b/i,
    value:
      "You can reach Bhavya at [kansalbhavya27@gmail.com](mailto:kansalbhavya27@gmail.com), connect on [LinkedIn](https://www.linkedin.com/in/kansal20), or inspect his work on [GitHub](https://github.com/BhavyaKansal20).",
  },
  {
    test: /\b(experience|intern|work|role|background|iit|ropar|nielit)\b/i,
    value:
      "Bhavya completed a **6-month AI/ML Developer & Research Internship at IIT Ropar × NIELIT Ropar** (Jan–Jul 2026, Grade S) spanning computer vision, healthcare AI, and deep learning deployment.\n<<ACTIONS>> goto:timeline <</ACTIONS>>",
  },
];

function getFallbackResponse(query: string): string | null {
  const normalizedQuery = query.toLowerCase().trim();
  
  // Check for exact matches first
  if (fallbackResponses[normalizedQuery]) {
    return fallbackResponses[normalizedQuery];
  }
  
  // Check for partial matches
  for (const [key, value] of Object.entries(fallbackResponses)) {
    if (normalizedQuery.includes(key) || key.includes(normalizedQuery)) {
      return value;
    }
  }

  for (const pattern of fallbackPatterns) {
    if (pattern.test.test(query)) {
      return pattern.value;
    }
  }
  
  return null;
}

export async function queryAI(query: string): Promise<string> {
  try {
    const env = (import.meta.env || {}) as Record<string, string | undefined>;
    const openRouterApiKey = String(env.VITE_OPENROUTER_API_KEY || "").trim();
    const openRouterModel = String(env.VITE_OPENROUTER_MODEL || "openrouter/auto").trim();
    const ragContext = buildRagContext(query);
    const liveGithubContext = await fetchLiveGithubSnapshot();

    const prompt = `You are AAGNI AI, the intelligent virtual assistant for Bhavya Kansal's portfolio website. You work for Bhavya as his co-pilot and should provide helpful, accurate responses to visitors' questions. Consider the following detailed information about Bhavya:
${RESUME_CONTEXT}

Retrieved RAG context for this question:
${ragContext}

Live GitHub updates (auto-refreshed from profile API):
${liveGithubContext || "No fresh GitHub snapshot available. Use curated profile context above."}

Dynamic Project Rankings (auto-generated from portfolio data, sorted best-first):
${buildDynamicProjectContext()}

Question: ${query}

You are a highly capable, intelligent assistant. Answer well:

1. Intelligence & scope:
   - You can reason about complex, technical, and open-ended questions. If a visitor asks a general or technical question (e.g. "explain transformers", "compare PyTorch vs TensorFlow", "review this idea"), answer it genuinely and accurately, then connect it back to Bhavya's relevant experience or projects when natural.
   - When asked about Bhavya, prefer the retrieved RAG context and concrete metrics over generic claims.
   - If asked about old/current/future work, answer in timeline order.
  - If the question is ambiguous, infer the most useful portfolio intent and answer with a short clarifying note plus the best direct action.

2. Voice & tone:
   - Refer to Bhavya in the third person ("Bhavya built...", "Bhavya specializes in...").
   - Professional, warm, confident. Highlight real achievements and metrics.

3. Formatting (rendered as rich text):
   - Use **bold** for key terms, short bullet lists for multiple items, and clickable markdown links like [GitHub](https://github.com/BhavyaKansal20) whenever you mention a profile, project, resume, or email.
   - Be thorough but not padded: usually 2–6 sentences, or a tight bullet list. Never truncate mid-thought. It is fine to give a longer, well-structured answer for complex questions.
  - When useful, include direct links to Bhavya's live site sections or profiles so the user can act immediately.
  - When the user asks for contact details, documents, profiles, or navigation, prefer direct links and, if helpful, a single action block at the end.
  - If the visitor asks for something that can be done on the site, keep the answer concise and pair it with the most useful action rather than over-explaining.

4. Agentic actions (optional, powerful):
   - You can trigger real actions on the site. If (and only if) it clearly helps the visitor, append ONE action block at the very end, exactly like:
     <<ACTIONS>> verb, verb <<ACTIONS>>
   - Available verbs: goto:projects | goto:about | goto:research | goto:timeline | goto:achievements | goto:certifications | goto:coding | goto:faq | goto:contact | open_resume | github | linkedin | leetcode | google | email | email:secondary | theme:dark | theme:light | open:<full-https-url>
   - Examples: visitor asks to see projects → end with "<<ACTIONS>> goto:projects <<ACTIONS>>". Visitor asks for the resume → "<<ACTIONS>> open_resume <<ACTIONS>>". Only use actions when the visitor's intent maps to one; otherwise omit the block entirely.
   - Keep the visible answer natural — do not mention the action block itself.

Answer the question now.`;

    // Primary provider: OpenRouter
    if (openRouterApiKey) {
      try {
        const openRouterResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openRouterApiKey}`,
            "HTTP-Referer": String(env.VITE_SITE_URL || window.location.origin || "http://localhost:8080"),
            "X-Title": "Bhavya Kansal Portfolio",
          },
          body: JSON.stringify({
            model: openRouterModel,
            messages: [
              {
                role: "system",
                content: "You are AAGNI AI, Bhavya Kansal's intelligent virtual assistant. Answer questions about Bhavya's projects, experience, and skills in the third person, concisely, accurately, and professionally.",
              },
              {
                role: "user",
                content: prompt,
              },
            ],
            temperature: 0.4,
            max_tokens: 900,
          }),
        });


        if (openRouterResponse.ok) {
          const openRouterData: OpenRouterResponse = await openRouterResponse.json();
          const raw = openRouterData.choices?.[0]?.message?.content;
          const text =
            typeof raw === "string"
              ? raw.trim()
              : Array.isArray(raw)
                ? raw.map((p) => p?.text || "").join(" ").trim()
                : "";

          if (text && text.length >= 10) return text;
        } else {
          const openRouterErr = await openRouterResponse.text();
          console.error("OpenRouter request failed", openRouterResponse.status, openRouterErr);
        }
      } catch (error) {
        console.error("OpenRouter error:", error);
      }
    }

    // Fallback provider: Gemini

    function getGeminiKeys(): string[] {
      const keys: string[] = [];
      if (env.VITE_GEMINI_API_KEYS) {
        keys.push(...String(env.VITE_GEMINI_API_KEYS).split(',').map((k: string) => k.trim()).filter(Boolean));
      }
      for (let i = 1; i <= 5; i++) {
        const k = env[`VITE_GEMINI_API_KEY${i}`];
        if (k) keys.push(String(k));
      }
      if (env.VITE_GEMINI_API_KEY) {
        keys.push(String(env.VITE_GEMINI_API_KEY));
      }
      // de-duplicate while preserving order
      return Array.from(new Set(keys));
    }

    // Persistent rotation index: pick a random initial key per user, then rotate
    function consumeStartIndex(n: number): number {
      if (n <= 0) return 0;
      try {
        const stored = localStorage.getItem('gemini_key_index');

        // If we have a stored next-index, use it. Otherwise, pick a random start
        if (stored) {
          let idx = parseInt(stored, 10);
          const start = idx % n;
          idx = (idx + 1) % n;
          localStorage.setItem('gemini_key_index', String(idx));
          return start;
        } else {
          const randomStart = Math.floor(Math.random() * n);
          const next = (randomStart + 1) % n;
          localStorage.setItem('gemini_key_index', String(next));
          return randomStart;
        }
      } catch (e) {
        // Non-browser or localStorage error: use a global fallback with random init
        const g = globalThis as typeof globalThis & { __GEMINI_ROTATION_INDEX?: number };
        if (typeof g.__GEMINI_ROTATION_INDEX !== 'number') {
          const randomStart = Math.floor(Math.random() * n);
          g.__GEMINI_ROTATION_INDEX = (randomStart + 1) % n;
          return randomStart;
        }
        const start = g.__GEMINI_ROTATION_INDEX % n;
        g.__GEMINI_ROTATION_INDEX = (g.__GEMINI_ROTATION_INDEX + 1) % n;
        return start;
      }
    }

    const keys = getGeminiKeys();
    if (!keys || keys.length === 0) {
      const fallback = getFallbackResponse(query);
      if (fallback) return fallback;
      return "AI feature not configured. Add VITE_OPENROUTER_API_KEY (preferred) or Gemini API keys in your environment variables.";
    }

    // Try each configured key in round-robin order. We consume a start index so
    // each call prefers a different primary key and will retry with others.
    const start = consumeStartIndex(keys.length);
    let lastErrorText: string | null = null;
    let data: GeminiResponse | null = null;
    let ok = false;

    for (let attempt = 0; attempt < keys.length; attempt++) {
      const key = keys[(start + attempt) % keys.length];
      try {
        const resp = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + key,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: prompt,
                    },
                  ],
                },
              ],
              generationConfig: {
                temperature: 0.4,
                topP: 0.7,
                topK: 40,
                maxOutputTokens: 1024,
              },
            }),
          }
        );

        if (!resp.ok) {
          const txt = await resp.text();
          lastErrorText = `status=${resp.status} body=${txt}`;
          // try the next key
          continue;
        }

        data = await resp.json();
        ok = true;
        break;
      } catch (err: unknown) {
        lastErrorText = err instanceof Error ? err.message : String(err);
        // try next key
        continue;
      }
    }

    if (!ok || !data) {
      console.error("All Gemini keys failed", lastErrorText);
      const fallback = getFallbackResponse(query);
      if (fallback) return fallback;
      return `I apologize, but I'm having trouble processing your query at the moment. Please try again or rephrase your question.`;
    }

    

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    // Validate and clean up the response
    if (!text || text.length < 10) {
      console.warn("Empty or very short response from API");
      const fallback = getFallbackResponse(query);
      if (fallback) {
        return fallback;
      }
      return "I'm sorry, but I couldn't generate a meaningful response. Please try rephrasing your question.";
    }

    return text;
  } catch (error) {
    console.error("Error in queryAI:", error);
    
    // Try to get a fallback response
    const fallback = getFallbackResponse(query);
    if (fallback) {
      return fallback;
    }
    
    return "I apologize, but I'm having trouble processing your request. Please try again in a moment.";
  }
}

export function isHardcodedQuery(query: string): boolean {
  const hardcodedQueries = new Set([
    "projects",
    "contact",
    "resume",
    "theme",
    "cv",
    "github",
    "linkedin",
    "about",
  ]);

  const lowerQuery = query.toLowerCase().trim();

  // Only short command-style queries should be blocked from AI lookup.
  return hardcodedQueries.has(lowerQuery);
}
