import type { Meta, StoryObj } from '@storybook/react'
import { within, userEvent, expect } from '@storybook/test'
import AddServiceModal from './AddServiceModal'

const meta: Meta<typeof AddServiceModal> = {
  title: 'Components/AddServiceModal',
  component: AddServiceModal,
  args: { onClose: () => {}, onAdd: () => {} },
}

export default meta
type Story = StoryObj<typeof AddServiceModal>

export const Step1: Story = {}

export const Step1SelectCompute: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('type-option-compute'))
    await expect(canvas.getByRole('radio', { name: /compute/i })).toHaveAttribute('aria-checked', 'true')
  },
}

export const FullFlow: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // Step 1: Select Database
    await userEvent.click(canvas.getByTestId('type-option-database'))
    await userEvent.click(canvas.getByTestId('next-step-btn'))

    // Step 2: Enter name
    await userEvent.type(canvas.getByTestId('service-name-input'), 'analytics-db-01')
    await userEvent.click(canvas.getByTestId('next-step-btn'))

    // Step 3: Review visible
    await expect(canvas.getByText('analytics-db-01')).toBeInTheDocument()
    await expect(canvas.getByText('Database')).toBeInTheDocument()
    await expect(canvas.getByTestId('confirm-add-btn')).toBeInTheDocument()
  },
}

export const ValidationError: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('type-option-storage'))
    await userEvent.click(canvas.getByTestId('next-step-btn'))
    // Try to continue without a name
    await userEvent.click(canvas.getByTestId('next-step-btn'))
    await expect(canvas.getByRole('alert')).toHaveTextContent('Service name is required')
  },
}
