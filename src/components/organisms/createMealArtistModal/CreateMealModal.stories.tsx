import * as fakeData from '@/../types/fake-data1';
import { Button } from '@/components/atoms/button';
import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { CreateMealArtistModal, CreateMealArtistModalProps } from '.';

export default {
  title: 'Organisms/EditMealModal',
  component: CreateMealArtistModal,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<CreateMealArtistModalProps> = (args) => {
  const [open, setOpen] = React.useState(true);

  function handleClose(params: any) {
    setOpen(false)
  }

  return (
    <div style={{
      width: '100%',
    }}>
      <CreateMealArtistModal {...args} onSubmit={handleClose} open={open} setOpen={setOpen} />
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
  mealArtist: mealArtists[0],
  meals: meals
};

export const Loading = Template.bind({});
Loading.args = {
  loading: true,
  mealArtist: mealArtists[0],
  meals: meals
};

