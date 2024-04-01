import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { MealArtistModal, MealArtistModalProps } from './MealArtistModal';
import { Button } from '@/components/atoms/button';
import { fakeMealComplete, fakeUserWithMeals } from '../../../../types/fake-data1';

export default {
  title: 'Organisms/CreateMealModal',
  component: MealArtistModal,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<MealArtistModalProps> = (args) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{
      width: '100%',
    }}>
      <MealArtistModal {...args} open={true} setOpen={setOpen} />
      <Button onClick={() => setOpen(true)} text='open' />
    </div>
  )
}


const mealArtists = Array.from({ length: 10 }, () => fakeUserWithMeals()) as any
const meals = Array.from({ length: 10 }, () => fakeMealComplete())

export const Primary = Template.bind({});
Primary.args = {
  loading: false,
  meals: mealArtists as any,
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

