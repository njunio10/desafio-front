import type { ContactRecord } from '../types/record'

const now = new Date()

export const seedRecords: ContactRecord[] = [
  {
    id: 'rec-1',
    name: 'Marina Costa',
    email: 'marina@lumina.com',
    phone: '(11) 99876-4321',
    company: 'Lumina Studio',
    status: 'Ativo',
    createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 16).toISOString(),
    updatedAt: new Date(now.getTime() - 1000 * 60 * 60 * 4).toISOString(),
  },
  {
    id: 'rec-2',
    name: 'Felipe Rocha',
    email: 'felipe@northstar.io',
    phone: '(21) 98765-1234',
    company: 'Northstar',
    status: 'Ativo',
    createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 12).toISOString(),
    updatedAt: new Date(now.getTime() - 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    id: 'rec-3',
    name: 'Bianca Sales',
    email: 'bianca@verve.com',
    phone: '(31) 99111-2233',
    company: 'Verve Growth',
    status: 'Inativo',
    createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 11).toISOString(),
    updatedAt: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    id: 'rec-4',
    name: 'Lucas Andrade',
    email: 'lucas@aurora.dev',
    phone: '(41) 98888-7766',
    company: 'Aurora Labs',
    status: 'Ativo',
    createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 9).toISOString(),
    updatedAt: new Date(now.getTime() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: 'rec-5',
    name: 'Camila Torres',
    email: 'camila@atlas.co',
    phone: '(51) 99777-3344',
    company: 'Atlas Co.',
    status: 'Inativo',
    createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    updatedAt: new Date(now.getTime() - 1000 * 60 * 60 * 36).toISOString(),
  },
]
