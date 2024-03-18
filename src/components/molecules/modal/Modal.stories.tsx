// Import necessary dependencies and the Card component
import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Modal, ModalProps } from './Modal'; // Adjust the import path accordingly


// Define the Meta information for the story

export default {
  title: 'Molecules/Modal',
  component: Modal,
  tags: ['autodocs'],
} as Meta;
// Define a Template for the Story
const Template: StoryFn<ModalProps> = (args) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <button onClick={() => setOpen(true)}>Open Modal</button>
      <Modal {...args} open={open} setOpen={setOpen}>
        <div />
      </Modal>
    </div>
  );
};

// Create instances of the Template for different types of cards
export const Primary = Template.bind({});
Primary.args = {
};

