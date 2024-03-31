import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { CreateMealModal } from './CreateMealModal';
import { Button } from '@/components/atoms/button';
import { CreateMenuModal, CreateMenuModalProps } from '../createMenuModal/CreateMenuModal';
import { fakeMealComplete, fakeUserWithMeals } from '../../../../types/fake-data1';

export default {
  title: 'Organisms/CreateMealModal',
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
      <CreateMealModal {...args} open={true} setOpen={setOpen} />
      <Button onClick={() => setOpen(true)} text='open' />
    </div>
  )
}


const mealArtists = Array.from({ length: 10 }, () => fakeUserWithMeals()) as any
const meals = Array.from({ length: 10 }, () => fakeMealComplete())

export const Primary = Template.bind({});
Primary.args = {
  loading: false,
  meals: meals,
  onSubmit: (params) => {
    console.log(params)
  },
};

export const Loading = Template.bind({});
Loading.args = {
  loading: true,
  meals: meals,
  onSubmit: (params) => {
    console.log(params)
  },
};

