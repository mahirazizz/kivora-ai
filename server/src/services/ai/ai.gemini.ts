import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import { env } from '../../config/env.js';
import { GeneratedExperience } from '../../schemas/project.schema.js';
import { AIGenerateInput, AIRegenerateInput, AIProvider } from './ai.types.js';

export class GeminiAIProvider implements AIProvider {
  private model: GenerativeModel;

  constructor() {
    if (!env.geminiApiKey) {
      throw new Error('GEMINI_API_KEY is required for Gemini AI provider');
    }

    const genAI = new GoogleGenerativeAI(env.geminiApiKey);
    this.model = genAI.getGenerativeModel({
      model: env.aiModel || 'gemini-1.5-flash',
      generationConfig: {
        temperature: 0.7,
        topK: 1,
        topP: 1,
        maxOutputTokens: 2048,
      },
    });
  }

  async generateExperience(input: AIGenerateInput): Promise<GeneratedExperience> {
    try {
      const prompt = this.buildPrompt(input);

      // Call Gemini API
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Parse and validate the response
      return this.parseResponse(text, input.audience);
    } catch (error) {
      console.error('Gemini generation error:', error);
      throw {
        statusCode: 500,
        message: 'Failed to generate experience with AI',
        code: 'AI_GENERATION_FAILED',
      };
    }
  }

  async regenerateExperience(input: AIRegenerateInput): Promise<GeneratedExperience> {
    try {
      const prompt = this.buildRegeneratePrompt(input);

      // Call Gemini API
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Parse and validate the response
      return this.parseResponse(text, input.audience);
    } catch (error) {
      console.error('Gemini regeneration error:', error);
      throw {
        statusCode: 500,
        message: 'Failed to regenerate experience with AI',
        code: 'AI_REGENERATION_FAILED',
      };
    }
  }

  private buildPrompt(input: AIGenerateInput): string {
    return `You are a marketing expert creating an interactive experience for a product/service.

    Product Name: ${input.productName}
    Product Description: ${input.productDescription}
    Target Audience: ${input.audience}
    Tone: ${input.tone}

    Generate a structured marketing experience with the following exact JSON format. Do not include any other text in your response, only the JSON object:

    {
      "headline": "A compelling, short headline for the experience",
      "subheadline": "A supporting subheadline that expands on the headline",
      "benefits": ["Benefit 1", "Benefit 2", "Benefit 3"],
      "cta": "A clear call-to-action",
      "visualStyle": "Choose one: modern, bold, creative, minimal, or luxury",
      "audience": "${input.audience}"
    }

    Make the experience engaging, specific to the product, and appropriate for the target audience and tone.
    Ensure benefits are specific and valuable, not generic.`;
  }

  private buildRegeneratePrompt(input: AIRegenerateInput): string {
    let prompt = `You are a marketing expert regenerating an interactive experience for a product/service.

    Product Name: ${input.productName}
    Product Description: ${input.productDescription}
    Target Audience: ${input.audience}
    Tone: ${input.tone}`;

    if (input.visualStyle) {
      prompt += `\nVisual Style Preference: ${input.visualStyle}`;
    }

    prompt += `

    Generate a FRESH and DIFFERENT marketing experience with the following exact JSON format. Do not include any other text in your response, only the JSON object.
    Make this version different from typical marketing copy - be creative and unique:

    {
      "headline": "A compelling, short headline for the experience (must be different from previous versions)",
      "subheadline": "A supporting subheadline that expands on the headline (must be different)",
      "benefits": ["Benefit 1", "Benefit 2", "Benefit 3"],
      "cta": "A clear call-to-action",
      "visualStyle": "Choose one: modern, bold, creative, minimal, or luxury",
      "audience": "${input.audience}"
    }

    Make this version unique and creative while still being effective for the target audience.`;

    return prompt;
  }

  private parseResponse(text: string, defaultAudience: string): GeneratedExperience {
    try {
      // Try to find JSON in the response (in case the model added extra text)
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const jsonStr = jsonMatch ? jsonMatch[0] : text;

      // Parse the JSON
      const parsed = JSON.parse(jsonStr);

      // Validate required fields
      if (
        !parsed.headline ||
        !parsed.subheadline ||
        !parsed.benefits ||
        !parsed.cta ||
        !parsed.visualStyle
      ) {
        throw new Error('Missing required fields in AI response');
      }

      // Ensure benefits is an array
      if (!Array.isArray(parsed.benefits) || parsed.benefits.length === 0) {
        throw new Error('Benefits must be a non-empty array');
      }

      // Return validated experience
      return {
        headline: parsed.headline.trim(),
        subheadline: parsed.subheadline.trim(),
        benefits: parsed.benefits.map((b: string) => b.trim()).filter(Boolean),
        cta: parsed.cta.trim(),
        visualStyle: parsed.visualStyle.trim(),
        audience: parsed.audience || defaultAudience,
      };
    } catch (error) {
      console.error('Failed to parse Gemini response:', error);
      console.error('Raw response:', text);

      // If parsing fails, throw a clear error
      throw {
        statusCode: 500,
        message: 'AI returned invalid response format. Please try again.',
        code: 'INVALID_AI_RESPONSE',
      };
    }
  }
}
