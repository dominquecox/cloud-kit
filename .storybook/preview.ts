import type { Preview, Decorator } from '@storybook/react'
import '../src/index.css'

const withPadding: Decorator = (Story) => {
  const { createElement } = require('react')
  return createElement('div', { style: { padding: '2rem', background: '#0f172a', minHeight: '100vh' } }, createElement(Story))
}

const preview: Preview = {
  decorators: [withPadding],
  parameters: {
    backgrounds: { disable: true },
    a11y: { config: {} },
    controls: { matchers: { color: /(background|color)$/i } },
  },
}

export default preview
