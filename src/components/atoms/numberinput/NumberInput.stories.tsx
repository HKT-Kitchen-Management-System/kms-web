import type { Meta, StoryObj } from '@storybook/react';
import NumberInput from './NumberInput';

const meta = {
  title: 'Atoms/NumberInput',
  component: NumberInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} as Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Text Input',
    name: 'textInput',
    //@ts-ignore
    register: () => { },
  },
};
