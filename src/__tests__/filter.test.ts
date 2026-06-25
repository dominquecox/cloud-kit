import { filterServices, type ServiceFilters } from '../utils/filter'
import { SERVICES } from '../data/services'

const noFilter: ServiceFilters = { type: 'All', status: 'All', search: '' }

describe('filterServices', () => {
  it('returns all services when no filters applied', () => {
    expect(filterServices(SERVICES, noFilter)).toHaveLength(SERVICES.length)
  })

  it('filters by type', () => {
    const result = filterServices(SERVICES, { ...noFilter, type: 'Compute' })
    expect(result.every((s) => s.type === 'Compute')).toBe(true)
    expect(result.length).toBeGreaterThan(0)
  })

  it('filters by status', () => {
    const result = filterServices(SERVICES, { ...noFilter, status: 'Error' })
    expect(result.every((s) => s.status === 'Error')).toBe(true)
    expect(result.length).toBeGreaterThan(0)
  })

  it('filters by search term (name match)', () => {
    const result = filterServices(SERVICES, { ...noFilter, search: 'postgres' })
    expect(result.every((s) => s.name.toLowerCase().includes('postgres'))).toBe(true)
  })

  it('filters by search term (specs match)', () => {
    const result = filterServices(SERVICES, { ...noFilter, search: 'NVMe' })
    expect(result.every((s) => s.specs.toLowerCase().includes('nvme'))).toBe(true)
  })

  it('search is case-insensitive', () => {
    const lower = filterServices(SERVICES, { ...noFilter, search: 'prod' })
    const upper = filterServices(SERVICES, { ...noFilter, search: 'PROD' })
    expect(lower).toEqual(upper)
  })

  it('combines type and status filters', () => {
    const result = filterServices(SERVICES, { ...noFilter, type: 'Networking', status: 'Active' })
    expect(result.every((s) => s.type === 'Networking' && s.status === 'Active')).toBe(true)
  })

  it('returns empty array when nothing matches', () => {
    const result = filterServices(SERVICES, { ...noFilter, search: 'zzz_no_match_zzz' })
    expect(result).toHaveLength(0)
  })

  it('returns empty array when type + status combo has no match', () => {
    // No Compute service has status Error in the seed data
    const result = filterServices(SERVICES, { ...noFilter, type: 'Security', status: 'Error' })
    expect(result).toHaveLength(0)
  })
})
