import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Button } from '@/components/atoms/button';
import { fakeMealComplete, fakeUserWithMeals } from '../../../../types/fake-data1';
import { ConfirmationModal, ConfirmationModalProps } from './ConfirmationModal';

export default {
  title: 'Organisms/ConfirmationModal',
  component: ConfirmationModal,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<ConfirmationModalProps> = (args) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{
      width: '100%',
    }}>
      <ConfirmationModal {...args} open={true} setOpen={setOpen} />
      <Button onClick={() => setOpen(true)} text='open' />
    </div>
  )
}


export const Primary = Template.bind({});
Primary.args = {
  prompt: 'Are you sure you want to delete this meal?',
  actions: [
    {
      text: 'Cancel',
      onClick: () => {
        console.log('cancel')
      },
      type: 'secondary'
    },
    {
      text: 'Delete',
      onClick: () => {
        console.log('delete')
      },
      type: 'danger'
    },

  ],
  info: {
    icon: 'WarningAmber',
    text: 'Comments are customer visible',
    color: 'black'
  },
  input: {
    label: 'Cancellation Comments',
    value: '',
    setValue: (value) => { },
    placeholder: 'Enter comments here'
  }
};
