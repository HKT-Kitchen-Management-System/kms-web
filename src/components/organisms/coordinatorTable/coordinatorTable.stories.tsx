import { OrderWithMenuOptionsAndShifts } from '@/types';
import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { fakeCustomerComplete, fakeEventComplete, fakeOrderComplete, fakeShiftComplete, fakeUserWithMeals } from '../../../../types/fake-data1';
import { CoordinatorTable, CoordinatorTableProps } from './coordinatorTable';

export default {
  title: 'Organisms/CoordinatorTable',
  component: CoordinatorTable,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<CoordinatorTableProps> = (args) => {
  return (
    <div style={{
    }}>
      <CoordinatorTable {...args} />
    </div>
  )
}

const fakeUsers = Array.from({ length: 100 }, (_, i) => fakeUserWithMeals())
export const Primary = Template.bind({});
Primary.args = {
  users: fakeUsers,
  type: 'Past',
  onRowClicked: (row) => {
    alert('Row clicked')
  },
  onCreate: () => {
    alert('Create clicked')
  }
};
