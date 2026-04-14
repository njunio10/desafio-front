import { useCallback, useEffect, useState } from 'react'

import { recordsService } from '../services/recordsService'
import type { ContactRecord, RecordFormValues } from '../types/record'

export function useRecords() {
  const [records, setRecords] = useState<ContactRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadRecords = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await recordsService.list()
      setRecords(response)
    } catch {
      setError('Nao foi possivel carregar os registros.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadRecords()
  }, [loadRecords])

  const saveRecord = useCallback(
    async (values: RecordFormValues, currentId?: string) => {
      setIsSaving(true)
      setError(null)

      try {
        await recordsService.save(values, currentId)
        const response = await recordsService.list()
        setRecords(response)
        return true
      } catch {
        setError('Nao foi possivel salvar o registro.')
        return false
      } finally {
        setIsSaving(false)
      }
    },
    [],
  )

  return {
    records,
    isLoading,
    isSaving,
    error,
    reload: loadRecords,
    saveRecord,
    clearError: () => setError(null),
  }
}
