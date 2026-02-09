import { z } from 'zod';

export const HusoResponseSchema = z.object({
  status: z.string(),
  message: z.string().nullable().optional(),
  countryCode: z.string(),
  countryName: z.string(),
  regionName: z.string(),
  cityName: z.string(),
  zoneName: z.string(), // Ejemplo: "America/New_York"
  abbreviation: z.string(),
  gmtOffset: z.number(),
  dst: z.string(), // Viene como string "0" o "1"
  zoneStart: z.number().nullable().optional(),
  zoneEnd: z.number().nullable().optional(),
  nextAbbreviation: z.string().nullable().optional(),
  timestamp: z.number(),
  formatted: z.string() // La fecha legible: "2026-02-03 04:40:00"
});

export type HusoResponse = z.infer<typeof HusoResponseSchema>;