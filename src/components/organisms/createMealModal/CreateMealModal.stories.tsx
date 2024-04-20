import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { CreateMealModal, CreateMealModalProps } from './CreateMealModal';
import { Button } from '@/components/atoms/button';
import { CreateMenuModal } from '../createMenuModal/CreateMenuModal';
import { fakeMealComplete } from '../../../../types/fake-data1';
import { PossibleMeals } from '@/types';

export default {
  title: 'Organisms/CreateMealModal',
  component: CreateMenuModal,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<CreateMealModalProps> = (args) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{
      width: '100%',
    }}>
      <CreateMealModal {...args} open={true} mealArtists={[]} setOpen={setOpen} />
      <Button onClick={() => setOpen(true)} text='open' />
    </div>
  )
}


const meals: PossibleMeals[] = Array.from({ length: 10 }, () => fakeMealComplete())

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

