import { useState } from 'react'
import type { ServiceType, Region } from '../../data/services'
import { SERVICE_TYPES, REGIONS } from '../../data/services'

export interface AddServiceFormState {
  step: 1 | 2 | 3
  type: ServiceType | null
  name: string
  region: Region
  nameError: string
}

const INITIAL_STATE: AddServiceFormState = {
  step:      1,
  type:      null,
  name:      '',
  region:    'us-east-1',
  nameError: '',
}

export function useAddServiceForm() {
  const [state, setState] = useState<AddServiceFormState>(INITIAL_STATE)

  function setType(type: ServiceType) {
    setState((s) => ({ ...s, type }))
  }

  function setName(name: string) {
    setState((s) => ({ ...s, name, nameError: '' }))
  }

  function setRegion(region: Region) {
    setState((s) => ({ ...s, region }))
  }

  function nextStep() {
    if (state.step === 1) {
      if (!state.type) return
      setState((s) => ({ ...s, step: 2 }))
    } else if (state.step === 2) {
      if (!state.name.trim()) {
        setState((s) => ({ ...s, nameError: 'Service name is required' }))
        return
      }
      setState((s) => ({ ...s, step: 3 }))
    }
  }

  function prevStep() {
    setState((s) => ({ ...s, step: Math.max(1, s.step - 1) as 1 | 2 | 3, nameError: '' }))
  }

  function reset() {
    setState(INITIAL_STATE)
  }

  const canProceed =
    state.step === 1 ? state.type !== null :
    state.step === 2 ? state.name.trim() !== '' :
    true

  return { state, setType, setName, setRegion, nextStep, prevStep, reset, canProceed }
}

export { SERVICE_TYPES, REGIONS }
