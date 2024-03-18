import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import * as fakeData from '@/../types/fake-data';
import { CreateMenuModal, CreateMenuModalProps } from './CreateMenuModal';
import { OrderListItemProps } from '@/components/molecules/orderListItem';
import { Button } from '@/components/atoms/button';
import { Meal } from '@prisma/client';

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


const meals = Array.from({ length: 10 }, () => fakeData.fakeMealComplete()) as Meal[]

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

