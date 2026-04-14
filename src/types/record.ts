export const recordStatuses = ['Ativo', 'Inativo'] as const

export type RecordStatus = (typeof recordStatuses)[number]

export type StatusFilter = RecordStatus | 'Todos'

export interface ContactRecord {
  id: string
  name: string
  email: string
  phone: string
  company: string
  status: RecordStatus
  createdAt: string
  updatedAt: string
}

export interface RecordFormValues {
  name: string
  email: string
  phone: string
  company: string
  status: RecordStatus
}
