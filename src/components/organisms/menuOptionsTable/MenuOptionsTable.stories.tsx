import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { fakeMenu } from '../../../../types/fake-data1';
import { MenuOptionsTable, MenuOptionsTableProps } from './MenuOptionsTable';

export default {
  title: 'Organisms/MenuOptionsTable',
  component: MenuOptionsTable,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<MenuOptionsTableProps> = (args) => {
  return (
    <div style={{
    }}>
      <MenuOptionsTable {...args} />
    </div>
  )
}

const fakeMenus = Array.from({ length: 100 }, (_, i) => fakeMenu())
export const Primary = Template.bind({});
Primary.args = {
  menus: fakeMenus as any,
  onRowClicked: (row) => {
    alert('Row clicked')
  },
  onCreate: () => {
    alert('Create clicked')
  }
};
