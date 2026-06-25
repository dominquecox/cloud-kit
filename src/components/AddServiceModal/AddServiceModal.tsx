import { clsx } from 'clsx'
import { X, Server, HardDrive, Network, Database, ShieldCheck, ChevronRight } from 'lucide-react'
import type { ServiceType, Service } from '../../data/services'
import { useAddServiceForm, SERVICE_TYPES, REGIONS } from './useAddServiceForm'

const TYPE_ICONS: Record<ServiceType, React.ElementType> = {
  Compute:    Server,
  Storage:    HardDrive,
  Networking: Network,
  Database:   Database,
  Security:   ShieldCheck,
}

const TYPE_DESC: Record<ServiceType, string> = {
  Compute:    'Virtual machines and container instances',
  Storage:    'Object, block, and file storage',
  Networking: 'VPCs, load balancers, and CDN',
  Database:   'SQL, NoSQL, and caching services',
  Security:   'WAF, IAM, and secrets management',
}

const STEP_LABELS = ['Choose type', 'Configure', 'Review']

interface AddServiceModalProps {
  onClose: () => void
  onAdd: (service: Omit<Service, 'id' | 'cost' | 'specs' | 'createdAt'>) => void
}

export default function AddServiceModal({ onClose, onAdd }: AddServiceModalProps) {
  const { state, setType, setName, setRegion, nextStep, prevStep, reset, canProceed } = useAddServiceForm()

  function handleSubmit() {
    if (!state.type) return
    onAdd({ name: state.name.trim(), type: state.type, status: 'Provisioning', region: state.region })
    reset()
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Add cloud service"
    >
      <div className="absolute inset-0 bg-black/70" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-lg bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <div>
            <h2 className="text-base font-semibold text-white">Add service</h2>
            <p className="text-xs text-gray-500 mt-0.5">Step {state.step} of 3 — {STEP_LABELS[state.step - 1]}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-1 rounded" aria-label="Close dialog" type="button">
            <X size={16} />
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex px-6 py-3 gap-2" aria-label="Progress steps">
          {STEP_LABELS.map((label, i) => (
            <div key={label} className="flex items-center gap-2 flex-1">
              <div className={clsx('w-5 h-5 rounded-full text-xs flex items-center justify-center font-semibold shrink-0',
                state.step > i + 1 ? 'bg-blue-600 text-white' :
                state.step === i + 1 ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-600'
              )}>
                {i + 1}
              </div>
              <span className={clsx('text-xs', state.step >= i + 1 ? 'text-gray-300' : 'text-gray-600')}>{label}</span>
              {i < 2 && <div className="flex-1 h-px bg-gray-800" />}
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="px-6 py-4 flex-1 min-h-[280px]">
          {/* Step 1: Choose type */}
          {state.step === 1 && (
            <div className="grid grid-cols-1 gap-2" role="radiogroup" aria-label="Service type">
              {SERVICE_TYPES.map((type) => {
                const Icon = TYPE_ICONS[type]
                const selected = state.type === type
                return (
                  <button
                    key={type}
                    onClick={() => setType(type)}
                    className={clsx(
                      'flex items-center gap-3 p-3 rounded-xl border text-left transition-all',
                      selected
                        ? 'border-blue-500 bg-blue-900/20'
                        : 'border-gray-700 hover:border-gray-500 hover:bg-gray-800/50',
                    )}
                    role="radio"
                    aria-checked={selected}
                    type="button"
                    data-testid={`type-option-${type.toLowerCase()}`}
                  >
                    <div className={clsx('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', selected ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400')}>
                      <Icon size={14} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{type}</p>
                      <p className="text-xs text-gray-500">{TYPE_DESC[type]}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          )}

          {/* Step 2: Configure */}
          {state.step === 2 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="service-name" className="text-xs font-medium text-gray-400">
                  Service name <span className="text-red-400" aria-hidden="true">*</span>
                </label>
                <input
                  id="service-name"
                  type="text"
                  value={state.name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={`e.g. prod-${state.type?.toLowerCase()}-01`}
                  aria-invalid={!!state.nameError}
                  aria-describedby={state.nameError ? 'name-error' : undefined}
                  className={clsx(
                    'w-full bg-gray-800 border text-sm text-white placeholder:text-gray-600 px-3 py-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none',
                    state.nameError ? 'border-red-500' : 'border-gray-700',
                  )}
                  data-testid="service-name-input"
                />
                {state.nameError && <p id="name-error" role="alert" className="text-xs text-red-400">{state.nameError}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="service-region" className="text-xs font-medium text-gray-400">Region</label>
                <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-labelledby="service-region" id="service-region">
                  {REGIONS.map((r) => (
                    <button
                      key={r}
                      onClick={() => setRegion(r)}
                      className={clsx(
                        'px-3 py-2 rounded-lg border text-xs text-left transition-colors',
                        state.region === r
                          ? 'border-blue-500 bg-blue-900/20 text-blue-300'
                          : 'border-gray-700 text-gray-400 hover:border-gray-500',
                      )}
                      role="radio"
                      aria-checked={state.region === r}
                      type="button"
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {state.step === 3 && (
            <div className="space-y-3">
              <p className="text-sm text-gray-400">Review your configuration before provisioning.</p>
              <div className="bg-gray-800/60 rounded-xl p-4 space-y-3">
                {[
                  { label: 'Type',   value: state.type   },
                  { label: 'Name',   value: state.name   },
                  { label: 'Region', value: state.region },
                  { label: 'Status', value: 'Provisioning (initial)' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{label}</span>
                    <span className="text-white font-medium">{value}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-600">Provisioning typically takes 2–5 minutes. You can monitor progress in the services grid.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-6 py-4 border-t border-gray-800">
          <button
            onClick={state.step === 1 ? onClose : prevStep}
            className="flex-1 border border-gray-700 hover:border-gray-500 text-gray-400 hover:text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
            type="button"
          >
            {state.step === 1 ? 'Cancel' : 'Back'}
          </button>
          {state.step < 3 ? (
            <button
              onClick={nextStep}
              disabled={!canProceed}
              className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
              type="button"
              data-testid="next-step-btn"
            >
              Continue <ChevronRight size={14} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
              type="button"
              data-testid="confirm-add-btn"
            >
              Provision service
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
