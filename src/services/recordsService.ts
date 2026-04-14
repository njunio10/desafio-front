import { seedRecords } from '../data/seedRecords'
import type { ContactRecord, RecordFormValues } from '../types/record'

let recordsDb = [...seedRecords]

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function sortRecords(records: ContactRecord[]) {
  return [...records].sort(
    (left, right) =>
      new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime(),
  )
}

export const recordsService = {
  async list() {
    await delay(350)
    return sortRecords(recordsDb)
  },

  async save(values: RecordFormValues, currentId?: string) {
    await delay(500)

    if (currentId) {
      recordsDb = recordsDb.map((record) =>
        record.id === currentId
          ? {
              ...record,
              ...values,
              updatedAt: new Date().toISOString(),
            }
          : record,
      )

      return recordsDb.find((record) => record.id === currentId) ?? null
    }

    const now = new Date().toISOString()
    const nextRecord: ContactRecord = {
      id: crypto.randomUUID(),
      ...values,
      createdAt: now,
      updatedAt: now,
    }

    recordsDb = [nextRecord, ...recordsDb]

    return nextRecord
  },
}
