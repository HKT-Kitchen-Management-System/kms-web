import type { Meta, StoryObj } from '@storybook/react';

import Form, { FormProps } from './Form';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Molecules/Form',
  component: Form,
  parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {
    inputs: [
      {
        label: 'First Name',
        type: 'text',
        name: 'firstName',
      },
      {
        label: 'Last Name',
        type: 'text',
        name: 'lastName',
      },
      {
        label: 'Specialty',
        type: 'text',
        name: 'lastName',
      },
      {
        label: 'Email',
        type: 'email',
        name: 'email',
      },
    ],
  },
};
export const SubmitOrder: Story = {
  args: {
    inputs: [
      {
        label: 'Name',
        type: 'text',
        name: 'name',
      },
      {
        label: 'Quantity',
        type: 'number',
        name: 'quantity',
      },
      {
        label: 'Message',
        type: 'textarea',
        name: 'email',
      },
      {
        label: 'Time and Date',
        type: 'datetime',
        name: 'datetime',
      },

    ],
  },
};
