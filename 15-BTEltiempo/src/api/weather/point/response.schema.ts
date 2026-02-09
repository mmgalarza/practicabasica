import { z } from 'zod';

// --- SUB-FICHAS (Componentes reutilizables) ---
// Añadimos optional() a los detalles porque el plan Free es impredecible
const WindSchema = z.object({
  speed: z.number().default(0),
  angle: z.number().default(0),
  dir: z.string().default('N/A')
}).optional();

const PrecipitationSchema = z.object({
  total: z.number().default(0),
  type: z.string().default('none')
}).optional();

// --- EL CUERPO DE LA RESPUESTA (220v) ---
export const PointResponseSchema = z.object({
  lat: z.string(),
  lon: z.string(),
  elevation: z.number(),
  timezone: z.string(),
  units: z.string(),
  
  current: z.object({
    icon: z.string(),
    icon_num: z.number(),
    summary: z.string(),
    temperature: z.number(),
    // Estos campos suelen fallar en el plan Free, los hacemos flexibles:
    feels_like: z.number().optional().default(function() { return 0; }), 
    wind: WindSchema,
    precipitation: PrecipitationSchema,
    cloud_cover: z.number().default(0),
    rel_humidity: z.number().optional().default(0),
    pressure: z.number().optional().default(1013)
  }),

  // El plan FREE devuelve NULL explícito en estas secciones
  // .nullable() permite el null, .optional() permite que no esté
  hourly: z.object({
    data: z.array(z.any())
  }).nullable().optional(),

  daily: z.object({
    data: z.array(z.any())
  }).nullable().optional()
});

export type PointResponse = z.infer<typeof PointResponseSchema>;