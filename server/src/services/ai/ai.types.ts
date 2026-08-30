// Core AI input/output types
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

// Used by GeminiAIProvider and MockAIProvider
export interface AIGenerateInput {
  productName: string;
  productDescription: string;
  audience: string;
  tone: string;
  visualStyle?: string;
}

export interface AIRegenerateInput {
  productName: string;
  productDescription: string;
  audience: string;
  tone: string;
  visualStyle?: string;
}

// Minimal shape matching GeneratedExperienceInput from project.schema
export interface GeneratedExperienceShape {
  headline: string;
  subheadline: string;
  benefits: string[];
  cta: string;
  visualStyle: string;
  audience: string;
}

export interface AIProvider {
  generateExperience(input: AIGenerateInput): Promise<GeneratedExperienceShape>;
  regenerateExperience(input: AIRegenerateInput): Promise<GeneratedExperienceShape>;
}
