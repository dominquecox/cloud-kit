import { clsx } from 'clsx'
import { Search } from 'lucide-react'
import type { ServiceFilters } from '../../utils/filter'
import type { ServiceType, ServiceStatus } from '../../data/services'
import { SERVICE_TYPES, SERVICE_STATUSES } from '../../data/services'

interface FilterBarProps {
  filters: ServiceFilters
  onChange: (f: Partial<ServiceFilters>) => void
  totalCount: number
  filteredCount: number
}

export default function FilterBar({ filters, onChange, totalCount, filteredCount }: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 px-6 py-4 border-b border-gray-800">
      <div className="relative flex-1 min-w-48 max-w-xs">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" aria-hidden="true" />
        <input
          type="search"
          placeholder="Search services…"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
          className="w-full bg-gray-800 border border-gray-700 text-sm text-white placeholder:text-gray-600 pl-9 pr-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          aria-label="Search services"
        />
      </div>

      <div className="flex items-center gap-1.5" role="group" aria-label="Filter by type">
        {(['All', ...SERVICE_TYPES] as const).map((t) => (
          <button
            key={t}
            onClick={() => onChange({ type: t as ServiceType | 'All' })}
            className={clsx(
              'px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
              filters.type === t
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700',
            )}
            aria-pressed={filters.type === t}
            type="button"
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1.5" role="group" aria-label="Filter by status">
        {(['All', ...SERVICE_STATUSES] as const).map((s) => (
          <button
            key={s}
            onClick={() => onChange({ status: s as ServiceStatus | 'All' })}
            className={clsx(
              'px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
              filters.status === s
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700',
            )}
            aria-pressed={filters.status === s}
            type="button"
          >
            {s}
          </button>
        ))}
      </div>

      <p className="ml-auto text-xs text-gray-600 shrink-0">
        {filteredCount} of {totalCount} services
      </p>
    </div>
  )
}
