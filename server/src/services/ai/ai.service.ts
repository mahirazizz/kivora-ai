import type {
  AIGenerateInput,
  AIRegenerateInput,
  AIProvider,
  GeneratedExperienceShape,
} from './ai.types.js';
import { GeminiAIProvider } from './ai.gemini.js';
import { env } from '../../config/env.js';

// Determine which AI provider to use
const getAIProvider = (): AIProvider => {
  if (env.geminiApiKey) {
    console.log('🤖 Using Gemini AI Provider');
    return new GeminiAIProvider();
  }

  console.log('⚠️  No AI API key found. AI generation will not work.');
  throw new Error('AI provider not configured. Please set AI_API_KEY in .env');
};

export class AIService {
  private static provider = getAIProvider();

  static async generateExperience(input: AIGenerateInput): Promise<GeneratedExperienceShape> {
    return this.provider.generateExperience(input);
  }

  static async regenerateExperience(input: AIRegenerateInput): Promise<GeneratedExperienceShape> {
    return this.provider.regenerateExperience(input);
  }
}
