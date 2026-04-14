import type { RecordStatus } from '../types/record'

const styles: Record<RecordStatus, string> = {
  Ativo:
    'border border-emerald-500/30 bg-emerald-500/12 text-emerald-300',
  Inativo:
    'border border-rose-500/30 bg-rose-500/12 text-rose-300',
}

interface StatusBadgeProps {
  status: RecordStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-lg px-3 py-1 text-xs font-semibold tracking-[0.12em] backdrop-blur-md ${styles[status]}`}
    >
      {status}
    </span>
  )
}
