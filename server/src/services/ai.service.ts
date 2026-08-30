import { GeneratedExperience } from '../../schemas/project.schema.js';
import { AIGenerateInput, AIRegenerateInput, AIProvider } from './ai.types.js';
import { GeminiAIProvider } from './ai.gemini.js';
// import { MockAIProvider } from './ai.mock.js';
import { env } from '../../config/env.js';

// Determine which AI provider to use
const getAIProvider = (): AIProvider => {
  // Use Gemini if API key is provided
  if (env.geminiApiKey) {
    console.log('🤖 Using Gemini AI Provider');
    return new GeminiAIProvider();
  }

  // Fallback to mock provider
  console.log('⚠️  No Gemini API key found. Using mock AI provider.');
  // return new MockAIProvider();
  throw new Error('AI provider not configured. Please set GEMINI_API_KEY in .env');
};

export class AIService {
  private static provider = getAIProvider();

  static async generateExperience(input: AIGenerateInput): Promise<GeneratedExperience> {
    return this.provider.generateExperience(input);
  }

  static async regenerateExperience(input: AIRegenerateInput): Promise<GeneratedExperience> {
    return this.provider.regenerateExperience(input);
  }
}
