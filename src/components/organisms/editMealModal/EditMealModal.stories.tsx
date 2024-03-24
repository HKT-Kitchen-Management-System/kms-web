import * as fakeData from '@/../types/fake-data1';
import { Button } from '@/components/atoms/button';
import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { EditMealModal, EditMealModalProps } from '.';

export default {
  title: 'Organisms/EditMealModal',
  component: EditMealModal,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<EditMealModalProps> = (args) => {
  const [open, setOpen] = React.useState(true);

  function handleClose(params: any) {
    setOpen(false)
  }

  return (
    <div style={{
      width: '100%',
    }}>
      <EditMealModal {...args} onSubmit={handleClose} open={open} setOpen={setOpen} />
      <Button onClick={() => setOpen(true)} text='open' />
    </div>
  )
}


const meals = Array.from({ length: 10 }, () => fakeData.fakeMealComplete()) as any
const mealArtists = Array.from({ length: 10 }, () => fakeData.fakeUserWithMeals()) as any
mealArtists[0].meals.push(meals[0])


export const Primary = Template.bind({});
Primary.args = {
  loading: false,
  mealArtists: mealArtists,
  meal: meals[0],
};

export const Loading = Template.bind({});
Loading.args = {
  loading: true,
  mealArtists: mealArtists,
  meal: meals[0],
};

