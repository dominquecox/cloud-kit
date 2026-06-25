import { clsx } from 'clsx'
import { Cloud, LayoutGrid, Activity, Settings, Bell } from 'lucide-react'

const NAV_ITEMS = [
  { icon: LayoutGrid, label: 'Services', active: true  },
  { icon: Activity,   label: 'Activity', active: false },
  { icon: Bell,       label: 'Alerts',   active: false },
  { icon: Settings,   label: 'Settings', active: false },
]

export default function Sidebar() {
  return (
    <nav
      className="w-16 shrink-0 bg-gray-950 border-r border-gray-800 flex flex-col items-center py-5 gap-1"
      aria-label="Primary navigation"
    >
      <div className="mb-6" aria-hidden="true">
        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
          <Cloud size={18} className="text-white" />
        </div>
      </div>

      {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
        <button
          key={label}
          className={clsx(
            'w-10 h-10 rounded-xl flex items-center justify-center transition-colors',
            active ? 'bg-blue-600/20 text-blue-400' : 'text-gray-600 hover:text-gray-300 hover:bg-gray-800',
          )}
          aria-label={label}
          aria-current={active ? 'page' : undefined}
          type="button"
        >
          <Icon size={18} />
        </button>
      ))}
    </nav>
  )
}
