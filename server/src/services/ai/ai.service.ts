import type { AIInput, AIOutput, RegenerateInput } from './ai.types.js';
import { buildExperiencePrompt, buildRegenerationPrompt } from './ai.prompt.js';

// Mock AI provider
// This is a realistic mock that returns structured, varied data
// In production, this would call a real LLM API (OpenAI, Claude, etc.)

const mockHeadlines = [
  'Transform Your Ideas Into Reality',
  'Experience the Future of Innovation',
  'Unlock Your Potential Today',
  'Create, Inspire, Elevate',
  'Where Creativity Meets Technology',
  'Your Vision, Amplified',
  'Innovate Without Limits',
  'Empower Your Journey',
];

const mockSubheadlines = [
  'Discover a smarter way to achieve your goals',
  'Built for the modern professional',
  'Experience seamless integration and powerful results',
  'Take control of your success story',
  'The future is here, and it\'s within reach',
  'Elevate your experience to new heights',
  'Simple. Powerful. Transformative.',
  'Where possibilities become reality',
];

const mockBenefitsPool = [
  'Intuitive user interface',
  'Real-time analytics and insights',
  'Seamless integration with existing tools',
  'Enterprise-grade security',
  ' 24/7 dedicated support',
  'Customizable workflows',
  'Advanced automation capabilities',
  'Mobile-first experience',
  'Scalable infrastructure',
  'Cost-effective solution',
  'Rapid deployment',
  'Built-in collaboration features',
];

const mockCTAs = [
  'Get Started Now',
  'Explore Our Solution',
  'Transform Your Business',
  'Start Your Free Trial',
  'Learn More Today',
  'Join Us Now',
  'Experience the Difference',
  'Take the Next Step',
];

const visualStyles = ['modern', 'minimal', 'bold', 'elegant', 'playful', 'professional'];

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomBenefits(count: number = 3): string[] {
  const benefits: string[] = [];
  const pool = [...mockBenefitsPool];

  for (let i = 0; i < count && pool.length > 0; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    benefits.push(pool[idx]);
    pool.splice(idx, 1);
  }

  return benefits.length > 0 ? benefits : [mockBenefitsPool[0], mockBenefitsPool[1]];
}

export async function generateExperience(input: AIInput): Promise<AIOutput> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Log the prompt (in production, this would be sent to the LLM)
  console.log('AI Prompt:', buildExperiencePrompt(input));

  // Generate mock response based on input
  const output: AIOutput = {
    headline: getRandomItem(mockHeadlines),
    subheadline: getRandomItem(mockSubheadlines),
    benefits: getRandomBenefits(3),
    cta: getRandomItem(mockCTAs),
    visualStyle: input.visualStyle || getRandomItem(visualStyles),
    audience: input.audience,
  };

  return output;
}

export async function regenerateExperience(input: RegenerateInput): Promise<AIOutput> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Log the regeneration prompt
  console.log('AI Regeneration Prompt:', buildRegenerationPrompt(input));

  // Generate different mock response
  const output: AIOutput = {
    headline: getRandomItem(mockHeadlines),
    subheadline: getRandomItem(mockSubheadlines),
    benefits: getRandomBenefits(3),
    cta: getRandomItem(mockCTAs),
    visualStyle: input.visualStyle || getRandomItem(visualStyles),
    audience: input.audience || 'General Audience',
  };

  return output;
}
