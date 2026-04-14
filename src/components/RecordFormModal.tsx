import { useEffect, useRef, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'

import { recordSchema, type RecordSchema } from '../schemas/recordSchema'
import type { ContactRecord } from '../types/record'
import { recordStatuses } from '../types/record'
import { formatPhone } from '../utils/format'

interface RecordFormModalProps {
  isOpen: boolean
  initialValues?: ContactRecord | null
  isSaving: boolean
  onClose: () => void
  onSubmit: (values: RecordSchema, currentId?: string) => Promise<void>
}

const defaultValues: RecordSchema = {
  name: '',
  email: '',
  phone: '',
  company: '',
  status: 'Ativo',
}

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

export function RecordFormModal({
  isOpen,
  initialValues,
  isSaving,
  onClose,
  onSubmit,
}: RecordFormModalProps) {
  const [isStatusMenuOpen, setIsStatusMenuOpen] = useState(false)
  const statusMenuRef = useRef<HTMLDivElement | null>(null)

  const {
    control,
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<RecordSchema>({
    resolver: zodResolver(recordSchema),
    defaultValues,
  })

  useEffect(() => {
    if (!isOpen) {
      return
    }

    if (initialValues) {
      reset({
        name: initialValues.name,
        email: initialValues.email,
        phone: initialValues.phone,
        company: initialValues.company,
        status: initialValues.status,
      })
      return
    }

    reset(defaultValues)
  }, [initialValues, isOpen, reset])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSaving) {
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, isSaving, onClose])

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

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/82 p-4 backdrop-blur-md sm:items-center">
      <button
        type="button"
        aria-label="Fechar formulario"
        className="absolute inset-0"
        onClick={() => {
          if (!isSaving) {
            onClose()
          }
        }}
      />

      <div
        data-cy="record-form-modal"
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-lg border border-white/12 bg-[#0d0d0d]/95 shadow-[0_28px_64px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,_rgba(255,255,255,0.02),_transparent_26%)]" />
        <div className="relative border-b border-white/10 bg-white/[0.03] px-6 py-5 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/62">
            {initialValues ? 'Editar registro' : 'Novo registro'}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-white">
            {initialValues
              ? 'Atualize as informacoes do contato'
              : 'Preencha os dados para criar um novo contato'}
          </h2>
        </div>

        <form
          className="relative grid gap-4 px-6 py-5 sm:px-8 sm:py-6"
          onSubmit={handleSubmit(async (values) => {
            await onSubmit(values, initialValues?.id)
          })}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 sm:col-span-2">
              <span className="text-sm font-medium text-white/70">Nome</span>
              <input
                {...register('name')}
                data-cy="record-name-input"
                placeholder="Ex.: Marina Costa"
                className="h-12 rounded-lg border border-white/10 bg-white/[0.04] px-4 text-white outline-none backdrop-blur-md transition duration-300 placeholder:text-white/28 focus:border-white/24 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(255,255,255,0.04)]"
              />
              <span className="min-h-5 text-sm text-red-400">
                {errors.name?.message ?? ''}
              </span>
            </label>

            <label className="grid gap-1.5">
              <span className="text-sm font-medium text-white/70">E-mail</span>
              <input
                {...register('email')}
                data-cy="record-email-input"
                placeholder="nome@empresa.com"
                className="h-12 rounded-lg border border-white/10 bg-white/[0.04] px-4 text-white outline-none backdrop-blur-md transition duration-300 placeholder:text-white/28 focus:border-white/24 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(255,255,255,0.04)]"
              />
              <span className="min-h-5 text-sm text-red-400">
                {errors.email?.message ?? ''}
              </span>
            </label>

            <label className="grid gap-1.5">
              <span className="text-sm font-medium text-white/70">Telefone</span>
              <Controller
                control={control}
                name="phone"
                render={({ field }) => (
                  <input
                    value={field.value}
                    onBlur={field.onBlur}
                    onChange={(event) => field.onChange(formatPhone(event.target.value))}
                    data-cy="record-phone-input"
                    placeholder="(00) 00000-0000"
                    className="h-12 rounded-lg border border-white/10 bg-white/[0.04] px-4 text-white outline-none backdrop-blur-md transition duration-300 placeholder:text-white/28 focus:border-white/24 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(255,255,255,0.04)]"
                  />
                )}
              />
              <span className="min-h-5 text-sm text-red-400">
                {errors.phone?.message ?? ''}
              </span>
            </label>

            <label className="grid gap-1.5">
              <span className="text-sm font-medium text-white/70">Empresa</span>
              <input
                {...register('company')}
                data-cy="record-company-input"
                placeholder="Ex.: Lumina Studio"
                className="h-12 rounded-lg border border-white/10 bg-white/[0.04] px-4 text-white outline-none backdrop-blur-md transition duration-300 placeholder:text-white/28 focus:border-white/24 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(255,255,255,0.04)]"
              />
              <span className="min-h-5 text-sm text-red-400">
                {errors.company?.message ?? ''}
              </span>
            </label>

            <label className="grid gap-1.5">
              <span className="text-sm font-medium text-white/70">Status</span>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <div ref={statusMenuRef} className="relative">
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={isStatusMenuOpen}
                      onClick={() => setIsStatusMenuOpen((current) => !current)}
                      data-cy="record-status-trigger"
                      className="flex h-12 w-full items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-4 text-left text-white outline-none backdrop-blur-md transition duration-300 hover:bg-white/[0.06]"
                    >
                      <span>{field.value}</span>
                      <span
                        className={`text-white/42 transition ${
                          isStatusMenuOpen ? 'rotate-180' : ''
                        }`}
                      >
                        <ChevronDownIcon />
                      </span>
                    </button>

                    {isStatusMenuOpen ? (
                      <div
                        role="listbox"
                        className="absolute z-20 mt-2 w-full overflow-hidden rounded-lg border border-white/10 bg-[#161616] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.85)]"
                      >
                        {recordStatuses.map((status) => {
                          const isSelected = field.value === status

                          return (
                            <button
                              key={status}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              data-cy={`record-status-option-${status.toLowerCase()}`}
                              onClick={() => {
                                field.onChange(status)
                                setIsStatusMenuOpen(false)
                              }}
                              className={`flex h-10 w-full items-center px-4 text-left text-sm transition ${
                                isSelected
                                  ? 'bg-white/10 text-white'
                                  : 'text-white/76 hover:bg-white/[0.05]'
                              }`}
                            >
                              {status}
                            </button>
                          )
                        })}
                      </div>
                    ) : null}
                  </div>
                )}
              />
              <span className="min-h-5 text-sm text-red-400">
                {errors.status?.message ?? ''}
              </span>
            </label>
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              data-cy="cancel-record-button"
              className="h-10 rounded-lg border border-white/10 bg-white/[0.03] px-5 text-sm font-semibold text-white/82 transition duration-300 hover:border-white/16 hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSaving}
              data-cy="submit-record-button"
              className="h-10 rounded-lg border border-white/16 bg-white px-5 text-sm font-semibold text-black transition duration-300 hover:scale-[1.01] hover:bg-white/92 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? 'Salvando...' : initialValues ? 'Salvar alteracoes' : 'Criar registro'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
