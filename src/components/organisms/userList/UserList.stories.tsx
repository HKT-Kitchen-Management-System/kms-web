import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import * as fakeData from '@/../types/fake-data';
import { UserList, UserListProps } from './UserList';
import { UserListItemProps } from '@/components/molecules/userListItem';

export default {
  title: 'Organisms/UserList',
  component: UserList,
  parameters: {
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<UserListProps> = (args) => (
  <div style={{
    width: '100%',
  }}>
    <UserList {...args} />
  </div>
)

const users = []
for (let i = 0; i < 5; i++) {
  const user = fakeData.fakeOrderComplete() as any
  const event = fakeData.fakeEvent() as any
  const customer = fakeData.fakeCustomer() as any

  users.push({
    user: { ...user, id: `${i}` },
    event,
    customer,
  })
}

export const Primary = Template.bind({});
Primary.args = {
  users,
  onUserClick: (user) => { alert(`User ${user.id} clicked`) },
};

