import { z } from 'zod';

export const ProjectCreateSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  audience: z.string().min(1, 'Audience is required'),
  tone: z.string().min(1, 'Tone is required'),
});

export const ProjectUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().min(10).optional(),
  audience: z.string().min(1).optional(),
  tone: z.string().min(1).optional(),
  status: z.enum(['DRAFT', 'GENERATED']).optional(),
});

export const GenerateExperienceSchema = z.object({
  audience: z.string().optional(),
  tone: z.string().optional(),
  visualStyle: z.string().optional(),
});

export const GeneratedExperienceSchema = z.object({
  headline: z.string().min(1, 'Headline is required'),
  subheadline: z.string().min(1, 'Subheadline is required'),
  benefits: z.array(z.string().min(1)).min(1, 'At least one benefit is required'),
  cta: z.string().min(1, 'CTA is required'),
  visualStyle: z.string().min(1, 'Visual style is required'),
  audience: z.string().min(1, 'Audience is required'),
});

export type ProjectCreateInput = z.infer<typeof ProjectCreateSchema>;
export type ProjectUpdateInput = z.infer<typeof ProjectUpdateSchema>;
export type GenerateExperienceInput = z.infer<typeof GenerateExperienceSchema>;
export type GeneratedExperienceInput = z.infer<typeof GeneratedExperienceSchema>;
