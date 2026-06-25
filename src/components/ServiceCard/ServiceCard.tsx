import { clsx } from 'clsx'
import { Server, HardDrive, Network, Database, ShieldCheck, Trash2 } from 'lucide-react'
import type { Service } from '../../data/services'
import StatusBadge from '../StatusBadge/StatusBadge'

const TYPE_ICONS: Record<string, React.ElementType> = {
  Compute:    Server,
  Storage:    HardDrive,
  Networking: Network,
  Database:   Database,
  Security:   ShieldCheck,
}

const TYPE_COLORS: Record<string, string> = {
  Compute:    'bg-violet-900/40 text-violet-400',
  Storage:    'bg-blue-900/40 text-blue-400',
  Networking: 'bg-cyan-900/40 text-cyan-400',
  Database:   'bg-orange-900/40 text-orange-400',
  Security:   'bg-green-900/40 text-green-400',
}

interface ServiceCardProps {
  service: Service
  onRemove: (id: string) => void
}

export default function ServiceCard({ service, onRemove }: ServiceCardProps) {
  const Icon = TYPE_ICONS[service.type] ?? Server

  return (
    <article
      className="group bg-gray-900 border border-gray-800 hover:border-gray-600 rounded-xl p-5 transition-colors flex flex-col gap-4"
      aria-label={`${service.name} — ${service.type}`}
      data-testid={`service-card-${service.id}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={clsx('w-9 h-9 rounded-lg flex items-center justify-center shrink-0', TYPE_COLORS[service.type])}>
            <Icon size={16} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-white truncate">{service.name}</h3>
            <p className="text-xs text-gray-500">{service.type}</p>
          </div>
        </div>
        <StatusBadge status={service.status} size="sm" />
      </div>

      <div className="text-xs text-gray-500 space-y-1">
        <p className="text-gray-400">{service.specs}</p>
        <p>{service.region}</p>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <span className="text-sm font-bold text-white">${service.cost}<span className="text-xs font-normal text-gray-500">/mo</span></span>
        <button
          onClick={() => onRemove(service.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-600 hover:text-red-400 p-1 rounded"
          aria-label={`Remove ${service.name}`}
          type="button"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </article>
  )
}
