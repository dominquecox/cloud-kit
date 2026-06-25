import { renderHook, act } from '@testing-library/react'
import { useAddServiceForm } from '../components/AddServiceModal/useAddServiceForm'

describe('useAddServiceForm', () => {
  it('initializes at step 1 with no type selected', () => {
    const { result } = renderHook(() => useAddServiceForm())
    expect(result.current.state.step).toBe(1)
    expect(result.current.state.type).toBeNull()
    expect(result.current.canProceed).toBe(false)
  })

  it('canProceed becomes true after selecting a type', () => {
    const { result } = renderHook(() => useAddServiceForm())
    act(() => result.current.setType('Compute'))
    expect(result.current.state.type).toBe('Compute')
    expect(result.current.canProceed).toBe(true)
  })

  it('advances to step 2 after selecting a type', () => {
    const { result } = renderHook(() => useAddServiceForm())
    act(() => result.current.setType('Storage'))
    act(() => result.current.nextStep())
    expect(result.current.state.step).toBe(2)
  })

  it('does not advance from step 1 without a type', () => {
    const { result } = renderHook(() => useAddServiceForm())
    act(() => result.current.nextStep())
    expect(result.current.state.step).toBe(1)
  })

  it('sets a nameError and stays on step 2 when name is empty', () => {
    const { result } = renderHook(() => useAddServiceForm())
    act(() => result.current.setType('Database'))
    act(() => result.current.nextStep())
    act(() => result.current.nextStep()) // try to advance without name
    expect(result.current.state.step).toBe(2)
    expect(result.current.state.nameError).toBe('Service name is required')
  })

  it('clears nameError when name is set', () => {
    const { result } = renderHook(() => useAddServiceForm())
    act(() => result.current.setType('Database'))
    act(() => result.current.nextStep())
    act(() => result.current.nextStep()) // trigger error
    act(() => result.current.setName('my-db'))
    expect(result.current.state.nameError).toBe('')
  })

  it('advances to step 3 with a valid name', () => {
    const { result } = renderHook(() => useAddServiceForm())
    act(() => result.current.setType('Compute'))
    act(() => result.current.nextStep())
    act(() => result.current.setName('prod-server-01'))
    act(() => result.current.nextStep())
    expect(result.current.state.step).toBe(3)
  })

  it('goes back to previous step with prevStep', () => {
    const { result } = renderHook(() => useAddServiceForm())
    act(() => result.current.setType('Networking'))
    act(() => result.current.nextStep())
    expect(result.current.state.step).toBe(2)
    act(() => result.current.prevStep())
    expect(result.current.state.step).toBe(1)
  })

  it('resets to initial state', () => {
    const { result } = renderHook(() => useAddServiceForm())
    act(() => result.current.setType('Security'))
    act(() => result.current.nextStep())
    act(() => result.current.setName('my-waf'))
    act(() => result.current.reset())
    expect(result.current.state.step).toBe(1)
    expect(result.current.state.type).toBeNull()
    expect(result.current.state.name).toBe('')
  })

  it('updates region', () => {
    const { result } = renderHook(() => useAddServiceForm())
    act(() => result.current.setRegion('eu-west-1'))
    expect(result.current.state.region).toBe('eu-west-1')
  })
})
