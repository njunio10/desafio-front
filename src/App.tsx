import { useEffect, useMemo, useRef, useState } from 'react'

import { RecordFormModal } from './components/RecordFormModal'
import { RecordsTable } from './components/RecordsTable'
import { StatusBadge } from './components/StatusBadge'
import { useRecords } from './hooks/useRecords'
import type { ContactRecord, StatusFilter } from './types/record'

const statusOptions: StatusFilter[] = ['Todos', 'Ativo', 'Inativo']

function ChevronDownIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function App() {
  const { records, isLoading, isSaving, error, saveRecord, clearError } = useRecords()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('Todos')
  const [isStatusMenuOpen, setIsStatusMenuOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<ContactRecord | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)
  const statusMenuRef = useRef<HTMLDivElement | null>(null)

  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return records.filter((record) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        record.name.toLowerCase().includes(normalizedQuery)
      const matchesStatus =
        statusFilter === 'Todos' || record.status === statusFilter

      return matchesQuery && matchesStatus
    })
  }, [query, records, statusFilter])

  const activeRecords = records.filter((record) => record.status === 'Ativo').length
  const inactiveRecords = records.length - activeRecords

  const openNewRecordModal = () => {
    clearError()
    setFeedback(null)
    setSelectedRecord(null)
    setIsModalOpen(true)
  }

  const openEditModal = (record: ContactRecord) => {
    clearError()
    setFeedback(null)
    setSelectedRecord(record)
    setIsModalOpen(true)
  }

  useEffect(() => {
    if (!isStatusMenuOpen) {
      return
    }

    const onPointerDown = (event: MouseEvent) => {
      if (!statusMenuRef.current?.contains(event.target as Node)) {
        setIsStatusMenuOpen(false)
      }
    }

    window.addEventListener('mousedown', onPointerDown)
    return () => window.removeEventListener('mousedown', onPointerDown)
  }, [isStatusMenuOpen])

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <section className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0d0d0d]/88 p-6 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-8 lg:p-12">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,_rgba(255,255,255,0.02),_transparent_38%)]" />

        <div className="relative grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.36em] text-white/72">
              Mini painel administrativo
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
              Gerencie contatos com uma interface moderna, filtros em tempo real e
              edicao instantanea.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/62 sm:text-lg">
              Projeto em React + TypeScript com formulario validado por Zod,
              mascara de telefone e camada de dados separada dos componentes.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition duration-300 hover:border-white/14 hover:bg-white/[0.05]">
              <p className="text-sm text-white/50">Total</p>
              <p className="mt-3 text-3xl font-semibold text-white">{records.length}</p>
            </div>
            <div className="rounded-lg border border-white/12 bg-white/[0.05] p-5 backdrop-blur-md transition duration-300 hover:border-white/16 hover:bg-white/[0.06]">
              <p className="text-sm text-white/50">Ativos</p>
              <p className="mt-3 text-3xl font-semibold text-white">{activeRecords}</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition duration-300 hover:border-white/14 hover:bg-white/[0.05]">
              <p className="text-sm text-white/50">Inativos</p>
              <p className="mt-3 text-3xl font-semibold text-white">{inactiveRecords}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 flex flex-col gap-5 rounded-lg border border-white/10 bg-[#0d0d0d]/80 p-5 shadow-[0_24px_80px_-40px_rgba(255,255,255,0.22)] backdrop-blur-xl sm:p-6 lg:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-white">Listagem de registros</h2>
            <p className="mt-2 text-sm leading-7 text-white/48">
              Use o botao de editar para abrir o formulario com os dados do registro.
            </p>
          </div>

          <button
            type="button"
            onClick={openNewRecordModal}
            data-cy="open-new-record-modal"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-white/16 bg-white px-5 text-sm font-semibold text-black transition duration-300 hover:scale-[1.01] hover:bg-white/92 active:scale-[0.99]"
          >
            Novo registro
          </button>
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_220px]">
          <label className="grid gap-2">
            <span className="text-sm font-medium text-white/68">Buscar por nome</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              data-cy="search-input"
              placeholder="Digite um nome para filtrar em tempo real"
              className="h-10 rounded-lg border border-white/10 bg-white/[0.04] px-4 text-white outline-none backdrop-blur-md transition duration-300 placeholder:text-white/28 focus:border-white/26 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(255,255,255,0.04)]"
            />
          </label>

          <div className="grid gap-2">
            <span className="text-sm font-medium text-white/68">Status</span>
            <div ref={statusMenuRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={isStatusMenuOpen}
                onClick={() => setIsStatusMenuOpen((current) => !current)}
                data-cy="status-filter-trigger"
                className="flex h-10 w-full items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-4 text-left text-white outline-none backdrop-blur-md transition duration-300 hover:bg-white/[0.06]"
              >
                <span>{statusFilter === 'Todos' ? 'Todos' : statusFilter}</span>
                <span className={`text-white/42 transition ${isStatusMenuOpen ? 'rotate-180' : ''}`}>
                  <ChevronDownIcon />
                </span>
              </button>

              {isStatusMenuOpen ? (
                <div
                  role="listbox"
                  className="absolute z-20 mt-2 w-full overflow-hidden rounded-lg border border-white/10 bg-[#161616] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.85)]"
                >
                  {statusOptions.map((status) => {
                    const isSelected = statusFilter === status

                    return (
                      <button
                        key={status}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        data-cy={`status-filter-option-${status.toLowerCase()}`}
                        onClick={() => {
                          setStatusFilter(status)
                          setIsStatusMenuOpen(false)
                        }}
                        className={`flex h-10 w-full items-center px-4 text-left text-sm transition ${
                          isSelected
                            ? 'bg-white/10 text-white'
                            : 'text-white/76 hover:bg-white/[0.05]'
                        }`}
                      >
                        {status === 'Todos' ? 'Todos' : status}
                      </button>
                    )
                  })}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-white/42">Filtros ativos:</span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-white/78 backdrop-blur-md">
            Busca: {query.trim() ? query : 'todas'}
          </span>
          {statusFilter === 'Todos' ? (
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-white/78 backdrop-blur-md">
              Status: todos
            </span>
          ) : (
            <StatusBadge status={statusFilter} />
          )}
          <span
            data-cy="results-count"
            className="rounded-full border border-white/16 bg-white/[0.06] px-3 py-1 text-sm text-white backdrop-blur-md"
          >
            {filteredRecords.length} resultado(s)
          </span>
        </div>

        {feedback ? (
          <div
            data-cy="save-feedback"
            className="rounded-lg border border-white/14 bg-white/[0.05] px-4 py-3 text-sm text-white/80 backdrop-blur-md"
          >
            {feedback}
          </div>
        ) : null}

        {error ? (
          <div className="rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white/72 backdrop-blur-md">
            {error}
          </div>
        ) : null}

        {isLoading ? (
          <div className="grid gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-28 animate-pulse rounded-lg border border-white/10 bg-white/[0.04] backdrop-blur-md"
              />
            ))}
          </div>
        ) : (
          <RecordsTable records={filteredRecords} onSelectRecord={openEditModal} />
        )}
      </section>

      <RecordFormModal
        isOpen={isModalOpen}
        initialValues={selectedRecord}
        isSaving={isSaving}
        onClose={() => {
          if (!isSaving) {
            setIsModalOpen(false)
          }
        }}
        onSubmit={async (values, currentId) => {
          const success = await saveRecord(values, currentId)

          if (!success) {
            return
          }

          setFeedback(
            currentId
              ? 'Registro atualizado com sucesso.'
              : 'Novo registro criado com sucesso.',
          )
          setIsModalOpen(false)
          setSelectedRecord(null)
        }}
      />
    </main>
  )
}

export default App
