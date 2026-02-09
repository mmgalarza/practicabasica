import { z } from 'zod';

export const PlaceModelSchema = z.object({
  name: z.string(),
  place_id: z.string(),
  adm_area1: z.string().nullable().optional(),
  adm_area2: z.string().nullable().optional(),
  country: z.string(),
  lat: z.string(),
  lon: z.string(),
  timezone: z.string(),
  type: z.string()
});

// La respuesta oficial es un Array de estos objetos
export const FindPlacesResponseSchema = z.array(PlaceModelSchema);
export type Place = z.infer<typeof PlaceModelSchema>;