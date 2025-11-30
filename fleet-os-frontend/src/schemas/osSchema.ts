import { z } from 'zod'
export const osSchema = z.object({
  vehicle_id: z.string().uuid(),
  date: z.string().optional(),
  replaced_parts: z.string().optional(),
  problems: z.array(z.object({ description: z.string(), sector: z.string(), sim: z.boolean().optional(), nao: z.boolean().optional() }))
})
