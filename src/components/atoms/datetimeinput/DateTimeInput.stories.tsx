import type { Meta, StoryObj } from '@storybook/react';
import DateTimeInput from './DateTimeInput';
import { useForm } from 'react-hook-form';

const meta = {
  title: 'Atoms/DateTimeInput',
  component: DateTimeInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {},
} as Meta<typeof DateTimeInput>;

export default meta;
type Story = StoryObj<typeof meta>;
// const { register, handleSubmit, formState: { errors } } = useForm();

export const Default: Story = {
  args: {
    label: 'Date and Time Input',
    name: 'dateTimeInput',
    //@ts-ignore
    register: () => { },
  },
};

