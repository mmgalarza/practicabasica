import { z } from 'zod';

// --- REQUEST SCHEMA ---
export const FindPlacesRequestSchema = z.object({
  text: z.string().min(1, "El texto de búsqueda es obligatorio"),
  language: z.literal('en').default('en'),
  key: z.string().min(1, "La API Key es obligatoria")
});

export type FindPlacesRequest = z.infer<typeof FindPlacesRequestSchema>;