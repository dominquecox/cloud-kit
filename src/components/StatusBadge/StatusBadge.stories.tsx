import type { Meta, StoryObj } from '@storybook/react'
import StatusBadge from './StatusBadge'

const meta: Meta<typeof StatusBadge> = {
  title: 'Components/StatusBadge',
  component: StatusBadge,
  tags: ['autodocs'],
  argTypes: {
    status: { control: 'select', options: ['Active', 'Provisioning', 'Error'] },
    size:   { control: 'radio', options: ['sm', 'md'] },
  },
}

export default meta
type Story = StoryObj<typeof StatusBadge>

export const Active: Story = {
  args: { status: 'Active', size: 'md' },
}

export const Provisioning: Story = {
  args: { status: 'Provisioning', size: 'md' },
}

export const Error: Story = {
  args: { status: 'Error', size: 'md' },
}

export const Small: Story = {
  args: { status: 'Active', size: 'sm' },
}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <StatusBadge status="Active" />
      <StatusBadge status="Provisioning" />
      <StatusBadge status="Error" />
    </div>
  ),
}
