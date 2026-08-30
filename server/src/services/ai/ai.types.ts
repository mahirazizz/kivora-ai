export interface AIInput {
  projectName: string;
  description: string;
  audience: string;
  tone: string;
  visualStyle?: string;
}

export interface AIOutput {
  headline: string;
  subheadline: string;
  benefits: string[];
  cta: string;
  visualStyle: string;
  audience: string;
}

export interface RegenerateInput {
  projectName: string;
  description: string;
  audience?: string;
  tone?: string;
  visualStyle?: string;
}
