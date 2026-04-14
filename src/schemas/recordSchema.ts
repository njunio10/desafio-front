import { z } from 'zod'

import { recordStatuses } from '../types/record'

export const phonePattern = /^\(\d{2}\)\s\d{5}-\d{4}$/

export const recordSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Informe um nome com pelo menos 3 caracteres.'),
  email: z.string().trim().email('Informe um e-mail valido.'),
  phone: z.string().regex(phonePattern, 'Use o formato (00) 00000-0000.'),
  company: z
    .string()
    .trim()
    .min(2, 'Informe a empresa ou area responsavel.'),
  status: z.enum(recordStatuses),
})

export type RecordSchema = z.infer<typeof recordSchema>
