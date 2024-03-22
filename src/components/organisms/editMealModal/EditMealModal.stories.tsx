import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import * as fakeData from '@/../types/fake-data';
import { Button } from '@/components/atoms/button';
import { Meal } from '@prisma/client';
import { EditMealModal, EditMealModalProps } from '.';

export default {
  title: 'Organisms/EditMealModal',
  component: EditMealModal,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<EditMealModalProps> = (args) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{
      width: '100%',
    }}>
      <EditMealModal {...args} open={true} setOpen={setOpen} />
      <Button onClick={() => setOpen(true)} text='open' />
    </div>
  )
}


const meals = Array.from({ length: 10 }, () => fakeData.fakeMealComplete()) as any

export const Primary = Template.bind({});
Primary.args = {
  loading: false,
  onSubmit: (params) => {
    console.log(params)
  },
};

export const Loading = Template.bind({});
Loading.args = {
  loading: true,
  onSubmit: (params) => {
    console.log(params)
  },
};

