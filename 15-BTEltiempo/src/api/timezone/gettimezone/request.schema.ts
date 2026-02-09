import { z } from 'zod';

// --- REQUEST: Lo que Huso lleva escrito en su papelito ---
export const HusoRequestSchema = z.object({
  key: z.string().min(1, "La API Key de la institución es obligatoria"),
  format: z.literal('json'),
  by: z.literal('position'),
  lat: z.number(),
  lng: z.number(), // La institución usa 'lng'
});

export type HusoRequest = z.infer<typeof HusoRequestSchema>;