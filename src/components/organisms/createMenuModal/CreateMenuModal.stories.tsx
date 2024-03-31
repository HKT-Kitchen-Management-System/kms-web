import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { CreateMenuModal, CreateMenuModalProps } from './CreateMenuModal';
import { Button } from '@/components/atoms/button';
import { fakeMealComplete } from '../../../../types/fake-data1';

export default {
  title: 'Organisms/CreateMenuModal',
  component: CreateMenuModal,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<CreateMenuModalProps> = (args) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{
      width: '100%',
    }}>
      <CreateMenuModal {...args} open={true} setOpen={setOpen} />
      <Button onClick={() => setOpen(true)} text='open' />
    </div>
  )
}


const meals = Array.from({ length: 10 }, () => fakeMealComplete())

export const Primary = Template.bind({});
Primary.args = {
  loading: false,
  meals,
  onSubmit: (params) => {
    console.log(params)
  },
};

export const Loading = Template.bind({});
Loading.args = {
  loading: true,
  meals,
  onSubmit: (params) => {
    console.log(params)
  },
};

