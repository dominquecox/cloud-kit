import { clsx } from 'clsx'
import { CheckCircle2, Loader2, AlertTriangle } from 'lucide-react'
import type { ServiceStatus } from '../../data/services'

interface StatusBadgeProps {
  status: ServiceStatus
  size?: 'sm' | 'md'
}

const CONFIG: Record<ServiceStatus, { icon: React.ElementType; classes: string; label: string }> = {
  Active:       { icon: CheckCircle2,  classes: 'bg-green-900/40 text-green-400 border-green-700/50',  label: 'Active'       },
  Provisioning: { icon: Loader2,       classes: 'bg-blue-900/40 text-blue-400 border-blue-700/50',    label: 'Provisioning' },
  Error:        { icon: AlertTriangle, classes: 'bg-red-900/40 text-red-400 border-red-700/50',       label: 'Error'        },
}

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const { icon: Icon, classes, label } = CONFIG[status]
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        classes,
      )}
      aria-label={`Status: ${label}`}
    >
      <Icon
        size={size === 'sm' ? 10 : 12}
        className={status === 'Provisioning' ? 'animate-spin' : ''}
        aria-hidden="true"
      />
      {label}
    </span>
  )
}
