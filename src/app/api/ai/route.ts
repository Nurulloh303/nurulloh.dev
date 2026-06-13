import { NextResponse } from "next/server";

type RequestBody = {
  message?: string;
};

const responses: Array<{ keywords: string[]; reply: string }> = [
  {
    keywords: ["project", "nasl", "work", "portfolio"],
    reply:
      "Nurulloh's flagship project is NASL AI, built with scalable backend architecture, Redis caching, and enterprise API orchestration.",
  },
  {
    keywords: ["skills", "tech", "stack", "backend"],
    reply:
      "Core strengths include Node.js, TypeScript, PostgreSQL, Prisma, Redis, Docker, microservices, and system architecture for high-scale workloads.",
  },
  {
    keywords: ["experience", "career", "timeline"],
    reply:
      "Nurulloh has led backend initiatives across AI, fintech, and SaaS platforms with focus on reliability and performance.",
  },
  {
    keywords: ["hire", "contact", "recruiter"],
    reply:
      "For hiring and collaborations, use the Contact section or email nurulloh@engineer.dev. Availability is currently open.",
  },
];

function generateAnswer(message: string) {
  const normalized = message.toLowerCase();

  for (const item of responses) {
    if (item.keywords.some((keyword) => normalized.includes(keyword))) {
      return item.reply;
    }
  }

  return "NUR AI can help with projects, skills, experience, and recruiter guidance. Try asking about NASL AI or backend architecture.";
}

export async function POST(request: Request) {
  const body = (await request.json()) as RequestBody;
  const message = body.message?.trim();

  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  return NextResponse.json({
    answer: generateAnswer(message),
    suggestions: ["Show projects", "Explain backend skills", "How to hire Nurulloh"],
  });
}
