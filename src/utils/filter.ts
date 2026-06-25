import type { Service, ServiceType, ServiceStatus } from '../data/services'

export interface ServiceFilters {
  type:   ServiceType | 'All'
  status: ServiceStatus | 'All'
  search: string
}

export function filterServices(services: Service[], filters: ServiceFilters): Service[] {
  const q = filters.search.toLowerCase()
  return services.filter(
    (s) =>
      (filters.type   === 'All' || s.type   === filters.type) &&
      (filters.status === 'All' || s.status === filters.status) &&
      (q === '' || s.name.toLowerCase().includes(q) || s.specs.toLowerCase().includes(q)),
  )
}
