import type { Meta, StoryObj } from '@storybook/vue3-vite'

import { fn } from 'storybook/test'

// import PanelBBase from '../components/PanelB/PanelBBase.vue'
// import PanelBSection from '../components/PanelB/PanelBSection.vue'
import PanelBSection from './PanelBTest.vue'

const meta = {
  title: 'VORA/PanelB',
  component: PanelBSection,
  // This component will have an automatically generated docsPage entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  argTypes: {
    // size: { control: 'select', options: ['small', 'medium', 'large'] },
    // backgroundColor: { control: 'color' },
  },
  args: {
    // primary: false,
    // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
    // onClick: fn(),
  },
  parameters: {},
} satisfies Meta<typeof PanelBSection>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    // primary: true,
    // label: 'Button',
  },
}

// export const Secondary: Story = {
//   args: {
//     primary: false,
//     label: 'Button',
//   },
// };

// export const Large: Story = {
//   args: {
//     label: 'Button',
//     size: 'large',
//   },
// };

// export const Small: Story = {
//   args: {
//     label: 'Button',
//     size: 'small',
//   },
// };
