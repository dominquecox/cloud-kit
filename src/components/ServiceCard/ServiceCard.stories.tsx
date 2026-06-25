import type { Meta, StoryObj } from '@storybook/react'
import ServiceCard from './ServiceCard'
import type { Service } from '../../data/services'

const SAMPLE: Service = {
  id: '1',
  name: 'prod-web-server-01',
  type: 'Compute',
  status: 'Active',
  region: 'us-east-1',
  cost: 120,
  specs: '4 vCPU · 16 GB RAM',
  createdAt: '2024-09-12',
}

const meta: Meta<typeof ServiceCard> = {
  title: 'Components/ServiceCard',
  component: ServiceCard,
  tags: ['autodocs'],
  args: { onRemove: () => {} },
}

export default meta
type Story = StoryObj<typeof ServiceCard>

export const Active: Story = {
  args: { service: SAMPLE },
}

export const Provisioning: Story = {
  args: { service: { ...SAMPLE, name: 'staging-app-server', status: 'Provisioning', cost: 60 } },
}

export const Error: Story = {
  args: { service: { ...SAMPLE, name: 'cdn-edge-global', type: 'Networking', status: 'Error', cost: 95 } },
}

export const Database: Story = {
  args: {
    service: {
      ...SAMPLE,
      id: '2',
      name: 'postgres-primary',
      type: 'Database',
      status: 'Active',
      cost: 200,
      specs: '8 vCPU · 32 GB · 500 GB',
    },
  },
}

export const AllTypes: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 280px)', gap: '16px' }}>
      {(['Compute', 'Storage', 'Networking', 'Database', 'Security'] as const).map((type) => (
        <ServiceCard
          key={type}
          service={{ ...SAMPLE, id: type, name: `sample-${type.toLowerCase()}`, type }}
          onRemove={() => {}}
        />
      ))}
    </div>
  ),
}
