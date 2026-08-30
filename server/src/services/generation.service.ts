import { db } from '../config/database.js';
import { GeneratedExperienceSchema } from '../schemas/project.schema.js';
import { ProjectService } from './project.service.js';
import { AIService } from './ai/ai.service.js';

interface RegenerationOptions {
  tone?: string;
  audience?: string;
  visualStyle?: string;
}

export class GenerationService {
  static async generateExperience(userId: string, projectId: string) {
    // Get project and verify ownership.
    const project = await ProjectService.getProject(userId, projectId);

    const aiInput = {
      productName: project.name,
      productDescription: project.description,
      audience: project.audience ?? '',
      tone: project.tone ?? '',
    };

    // Generate content through the AI service.
    const generated = await AIService.generateExperience(aiInput);

    // Never trust raw AI output.
    const validated = GeneratedExperienceSchema.parse(generated);

    // Create or update the generated experience.
    const experience = await db.generatedExperience.upsert({
      where: {
        projectId,
      },
      update: {
        ...validated,
        audience: project.audience,
      },
      create: {
        projectId,
        ...validated,
        audience: project.audience,
      },
    });

    // Mark project as generated.
    await db.project.update({
      where: {
        id: projectId,
      },
      data: {
        status: 'GENERATED',
      },
    });

    return experience;
  }

  static async regenerateExperience(
    userId: string,
    projectId: string,
    options: RegenerationOptions
  ) {
    // Get project and verify ownership.
    const project = await ProjectService.getProject(userId, projectId);

    const audience = options.audience ?? project.audience;

    const tone = options.tone ?? project.tone;

    const aiInput = {
      productName: project.name,
      productDescription: project.description,
      audience,
      tone: tone ?? '',
      visualStyle: options.visualStyle,
    };

    // Generate new content.
    const generated = await AIService.regenerateExperience(aiInput);

    // Validate AI output.
    const validated = GeneratedExperienceSchema.parse(generated);

    // Update the existing experience.
    const experience = await db.generatedExperience.update({
      where: {
        projectId,
      },
      data: {
        ...validated,
        audience,
      },
    });

    // Update project configuration when changed.
    if (options.audience || options.tone) {
      await db.project.update({
        where: {
          id: projectId,
        },
        data: {
          ...(options.audience ? { audience: options.audience } : {}),

          ...(options.tone ? { tone: options.tone } : {}),
        },
      });
    }

    return experience;
  }
}

// Named function exports used by generation.controller
export const generateExperience = GenerationService.generateExperience.bind(GenerationService);
export const regenerateExperience = GenerationService.regenerateExperience.bind(GenerationService);
