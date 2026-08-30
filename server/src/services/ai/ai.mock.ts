import { GeneratedExperience } from '../../schemas/project.schema';
import { AIGenerateInput, AIRegenerateInput, AIProvider } from './ai.types';

const generateMockExperience = (input: AIGenerateInput): GeneratedExperience => {
  const experiences: Record<string, GeneratedExperience> = {
    'smartwatch': {
      headline: 'Move Smarter. Live Stronger.',
      subheadline: 'Technology designed around your everyday life.',
      benefits: ['Long-lasting battery', 'Built-in GPS', 'Advanced fitness tracking'],
      cta: 'Explore Now',
      visualStyle: 'modern',
      audience: input.audience,
    },
    'coffee': {
      headline: 'Brew Better. Start Stronger.',
      subheadline: 'Coffee crafted for the modern pace of life.',
      benefits: ['100% sustainable beans', 'Rich, smooth flavor', 'Ready in minutes'],
      cta: 'Taste the Difference',
      visualStyle: 'bold',
      audience: input.audience,
    },
    'fitness': {
      headline: 'Your Fitness Journey Starts Here',
      subheadline: 'Smart technology for a healthier you.',
      benefits: ['Personalized workouts', 'Real-time feedback', 'Progress tracking'],
      cta: 'Get Started',
      visualStyle: 'creative',
      audience: input.audience,
    },
    'travel': {
      headline: 'Adventure Awaits. Discover More.',
      subheadline: 'Plan your next journey with AI-powered recommendations.',
      benefits: ['Personalized itineraries', 'Hidden gem finder', 'Budget-friendly options'],
      cta: 'Start Exploring',
      visualStyle: 'minimal',
      audience: input.audience,
    },
  };

  // Try to match based on keywords in the product name/description
  const lowerName = input.productName.toLowerCase();
  const lowerDesc = input.productDescription.toLowerCase();

  let key = 'default';
  if (lowerName.includes('watch') || lowerName.includes('track') || lowerDesc.includes('smart')) {
    key = 'smartwatch';
  } else if (lowerName.includes('coffee') || lowerDesc.includes('brew')) {
    key = 'coffee';
  } else if (lowerName.includes('fit') || lowerDesc.includes('workout')) {
    key = 'fitness';
  } else if (lowerName.includes('travel') || lowerDesc.includes('journey')) {
    key = 'travel';
  }

  // Return a copy with the correct audience
  const experience = experiences[key] || experiences['smartwatch'];
  return {
    ...experience,
    audience: input.audience,
  };
};

export class MockAIProvider implements AIProvider {
  async generateExperience(input: AIGenerateInput): Promise<GeneratedExperience> {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
    return generateMockExperience(input);
  }

  async regenerateExperience(input: AIRegenerateInput): Promise<GeneratedExperience> {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
    
    const result = generateMockExperience({
      productName: input.productName,
      productDescription: input.productDescription,
      audience: input.audience,
      tone: input.tone,
    });

    // Modify slightly for regeneration
    const variations = {
      headline: [
        'Transform Your World Today',
        'Experience the Future Now',
        'Redefine Your Potential',
      ],
      subheadline: [
        'Innovation at your fingertips.',
        'Built for the modern lifestyle.',
        'Your journey to excellence begins here.',
      ],
      benefits: [
        ['Seamless integration', 'Intelligent design', 'Unmatched performance'],
        ['User-friendly interface', 'Smart automation', 'Real-time insights'],
        ['Customizable experience', 'Advanced features', 'Reliable performance'],
      ],
    };

    // Occasionally change the headline and subheadline for variety
    if (Math.random() > 0.5) {
      result.headline = variations.headline[Math.floor(Math.random() * variations.headline.length)];
    }
    if (Math.random() > 0.5) {
      result.subheadline = variations.subheadline[Math.floor(Math.random() * variations.subheadline.length)];
    }
    if (Math.random() > 0.3) {
      const benefitSet = variations.benefits[Math.floor(Math.random() * variations.benefits.length)];
      result.benefits = benefitSet;
    }

    return result;
  }
}