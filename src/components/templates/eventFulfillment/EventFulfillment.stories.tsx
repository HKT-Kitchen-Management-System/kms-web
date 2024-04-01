import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { EventFulfillment, EventFulfillmentProps } from './EventFulfillment';
import { fakeOrderCompleteWithEventAndShifts } from '../../../../types/fake-data1';

export default {
  title: 'Templates/EventFulfillment',
  component: EventFulfillment,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<EventFulfillmentProps> = (args) => {
  return (
    <div style={{
      width: '100%',
    }}>
      <EventFulfillment {...args} />
    </div>
  )
}

const fakeOrder = fakeOrderCompleteWithEventAndShifts()

export const Primary = Template.bind({});
Primary.args = {
  order: fakeOrder as any
};
