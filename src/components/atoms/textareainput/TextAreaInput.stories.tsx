import type { Meta, StoryObj } from '@storybook/react';
import TextAreaInput from './TextAreaInput';

const meta = {
  title: 'Atoms/TextAreaInput',
  component: TextAreaInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} as Meta<typeof TextAreaInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Text Area Input',
    name: 'textAreaInput',
    //@ts-ignore
    register: () => { },
  },
};

