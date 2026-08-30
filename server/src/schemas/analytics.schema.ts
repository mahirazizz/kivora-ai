import { z } from 'zod';

export const AnalyticsEventSchema = z.object({
  projectId: z.string().uuid('Invalid project ID'),
  eventType: z.enum(['VIEW', 'HOVER', 'INTERACTION', 'CTA_CLICK', 'REGENERATE']),
  metadata: z.record(z.unknown()).optional(),
});

export type AnalyticsEventInput = z.infer<typeof AnalyticsEventSchema>;
