import type { Meta, StoryObj } from '@storybook/react';
import SelectInput from './SelectInput';

const meta = {
  title: 'Atoms/SelectInput',
  component: SelectInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} as Meta<typeof SelectInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    options: ['Option 1', 'Option 2', 'Option 3'],
    name: 'selectInput',
    //@ts-ignore
    register: () => { },
  },
};

