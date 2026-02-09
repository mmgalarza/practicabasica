import { z } from 'zod';

export const WeatherRequestSchema = z.object({
  place_id: z.string().min(1, "El place_id es obligatorio"),
  sections: z.enum(['current', 'daily', 'hourly', 'all']).default('current'),
  timezone: z.string().optional().default('UTC'),
  language: z.literal('en'), // El único disponible en el plan free
  units: z.enum(['metric', 'us', 'uk', 'ca', 'auto']).default('metric'),
  key: z.string().min(1, "La API Key es obligatoria")
});

// Este es el "Plano" (Type) derivado del "Fusible" (Schema)
export type WeatherRequest = z.infer<typeof WeatherRequestSchema>;