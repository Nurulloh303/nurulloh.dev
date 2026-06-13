export type CurriculumCodeLanguage = "python" | "sql" | "bash" | "json" | "text";

export interface CurriculumCodeExample {
  title: string;
  language: CurriculumCodeLanguage;
  code: string;
  explanation: string;
  result?: string;
}

export interface CurriculumTopic {
  title: string;
  explanation: string;
  steps: string[];
  examples: CurriculumCodeExample[];
  practice: string;
}

export interface CurriculumMonth {
  number: number;
  slug: string;
  title: string;
  summary: string;
  goal: string;
  deliverable: string;
  topics: CurriculumTopic[];
}

export interface CurriculumPhase {
  id: string;
  period: string;
  title: string;
  description: string;
  stack: string[];
  months: number[];
}

export interface BackendCurriculum {
  title: string;
  subtitle: string;
  audience: string;
  duration: string;
  stack: string[];
  phases: CurriculumPhase[];
  months: CurriculumMonth[];
}
