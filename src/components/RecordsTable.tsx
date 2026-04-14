import { formatShortDate } from '../utils/format'
import type { ContactRecord } from '../types/record'
import { StatusBadge } from './StatusBadge'

interface RecordsTableProps {
  records: ContactRecord[]
  onSelectRecord: (record: ContactRecord) => void
}

function EditIcon() {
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
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  )
}

export function RecordsTable({
  records,
  onSelectRecord,
}: RecordsTableProps) {
  if (records.length === 0) {
    return (
      <div
        data-cy="empty-records-state"
        className="rounded-lg border border-white/10 bg-white/[0.04] p-10 text-center shadow-[0_20px_48px_-36px_rgba(0,0,0,0.72)] backdrop-blur-xl"
      >
        <p className="text-lg font-semibold text-white">Nenhum registro encontrado.</p>
        <p className="mt-3 text-sm leading-7 text-white/46">
          Ajuste os filtros ou crie um novo contato para preencher a lista.
        </p>
      </div>
    )
  }

  return (
    <>
      <div
        data-cy="records-table"
        className="hidden overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] shadow-[0_22px_52px_-38px_rgba(0,0,0,0.76)] backdrop-blur-xl lg:block"
      >
        <table className="min-w-full divide-y divide-white/10">
          <thead className="bg-white/[0.04] text-left text-[11px] font-semibold uppercase tracking-[0.28em] text-white/44">
            <tr>
              <th className="px-6 py-4">Nome</th>
              <th className="px-6 py-4">Empresa</th>
              <th className="px-6 py-4">Contato</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Atualizado</th>
              <th className="px-6 py-4 text-right">Acoes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {records.map((record) => (
              <tr key={record.id} data-cy={`record-row-${record.id}`}>
                <td className="px-6 py-5">
                  <div className="font-semibold text-white">{record.name}</div>
                  <div className="mt-1 text-sm text-white/42">{record.email}</div>
                </td>
                <td className="px-6 py-5 text-sm text-white/72">{record.company}</td>
                <td className="px-6 py-5 text-sm text-white/66">{record.phone}</td>
                <td className="px-6 py-5">
                  <StatusBadge status={record.status} />
                </td>
                <td className="px-6 py-5 text-sm text-white/42">
                  {formatShortDate(record.updatedAt)}
                </td>
                <td className="px-6 py-5 text-right">
                  <button
                    type="button"
                    onClick={() => onSelectRecord(record)}
                    aria-label={`Editar ${record.name}`}
                    data-cy={`edit-record-${record.id}`}
                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/[0.06] text-white transition duration-300 hover:border-white/18 hover:bg-white/[0.08]"
                  >
                    <EditIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 lg:hidden">
        {records.map((record) => (
          <div
            key={record.id}
            data-cy={`record-card-${record.id}`}
            className="rounded-lg border border-white/10 bg-white/[0.04] p-5 text-left shadow-[0_18px_42px_-32px_rgba(0,0,0,0.72)] backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-white">{record.name}</p>
                <p className="mt-1 text-sm text-white/44">{record.company}</p>
              </div>
              <StatusBadge status={record.status} />
            </div>

            <div className="mt-5 grid gap-3 text-sm text-white/68">
              <p>{record.email}</p>
              <p>{record.phone}</p>
              <p className="text-white/40">
                Atualizado em {formatShortDate(record.updatedAt)}
              </p>
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => onSelectRecord(record)}
                aria-label={`Editar ${record.name}`}
                data-cy={`edit-record-${record.id}`}
                className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-white/12 bg-white/[0.06] text-white transition duration-300 hover:border-white/18 hover:bg-white/[0.08]"
              >
                <EditIcon />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
