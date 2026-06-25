import { useState, useMemo } from 'react'
import { Plus, DollarSign } from 'lucide-react'
import Sidebar from './components/Sidebar/Sidebar'
import FilterBar from './components/FilterBar/FilterBar'
import ServiceCard from './components/ServiceCard/ServiceCard'
import AddServiceModal from './components/AddServiceModal/AddServiceModal'
import { SERVICES, type Service } from './data/services'
import { filterServices, type ServiceFilters } from './utils/filter'

const DEFAULT_FILTERS: ServiceFilters = { type: 'All', status: 'All', search: '' }

export default function App() {
  const [services, setServices] = useState<Service[]>(SERVICES)
  const [filters, setFilters] = useState<ServiceFilters>(DEFAULT_FILTERS)
  const [showModal, setShowModal] = useState(false)

  const filtered = useMemo(() => filterServices(services, filters), [services, filters])
  const totalCost = useMemo(() => filtered.reduce((sum, s) => sum + s.cost, 0), [filtered])

  function updateFilters(partial: Partial<ServiceFilters>) {
    setFilters((f) => ({ ...f, ...partial }))
  }

  function removeService(id: string) {
    setServices((prev) => prev.filter((s) => s.id !== id))
  }

  function addService(data: Omit<Service, 'id' | 'cost' | 'specs' | 'createdAt'>) {
    const newService: Service = {
      ...data,
      id:        String(Date.now()),
      cost:      0,
      specs:     'Provisioning…',
      createdAt: new Date().toISOString().split('T')[0],
    }
    setServices((prev) => [newService, ...prev])
  }

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden">
      <Sidebar />

      <div className="flex flex-col flex-1 min-w-0">
        <header className="px-6 py-4 border-b border-gray-800 flex items-center justify-between gap-4 shrink-0">
          <div>
            <h1 className="text-xl font-bold text-white">Cloud Services</h1>
            <div className="flex items-center gap-1.5 mt-0.5 text-xs text-gray-500">
              <DollarSign size={11} aria-hidden="true" />
              <span>${totalCost.toLocaleString()}/mo estimated</span>
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            data-testid="add-service-btn"
            type="button"
          >
            <Plus size={15} />
            Add service
          </button>
        </header>

        <FilterBar
          filters={filters}
          onChange={updateFilters}
          totalCount={services.length}
          filteredCount={filtered.length}
        />

        <main className="flex-1 overflow-y-auto p-6">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <p className="text-gray-600 text-sm">No services match your filters.</p>
              <button
                onClick={() => setFilters(DEFAULT_FILTERS)}
                className="mt-3 text-blue-400 hover:text-blue-300 text-sm underline"
                type="button"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div
              className="grid gap-4"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
              role="list"
              aria-label="Cloud services"
            >
              {filtered.map((service) => (
                <div key={service.id} role="listitem">
                  <ServiceCard service={service} onRemove={removeService} />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {showModal && (
        <AddServiceModal
          onClose={() => setShowModal(false)}
          onAdd={addService}
        />
      )}
    </div>
  )
}
