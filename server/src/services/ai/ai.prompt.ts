// Mock AI prompt builder
// In a real implementation, this would construct prompts for actual LLM providers

export function buildExperiencePrompt(params: {
  projectName: string;
  description: string;
  audience: string;
  tone: string;
}): string {
  return `
Generate an interactive marketing experience for:
Product/Service: ${params.projectName}
Description: ${params.description}
Target Audience: ${params.audience}
Tone: ${params.tone}

Return a JSON object with: headline, subheadline, benefits (array), cta, visualStyle
`;
}

export function buildRegenerationPrompt(params: {
  projectName: string;
  description: string;
  audience?: string;
  tone?: string;
  visualStyle?: string;
}): string {
  return `
Regenerate an interactive marketing experience for:
Product/Service: ${params.projectName}
Description: ${params.description}
${params.audience ? `Target Audience: ${params.audience}` : ''}
${params.tone ? `Tone: ${params.tone}` : ''}
${params.visualStyle ? `Visual Style: ${params.visualStyle}` : ''}

Return a JSON object with: headline, subheadline, benefits (array), cta, visualStyle
`;
}
