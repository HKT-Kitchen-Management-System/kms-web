import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import * as fakeData from '@/../types/fake-data';
import { MenuList, MenuListProps } from './MenuList';
import { Menu } from '@prisma/client';
import { OrderWithMenuOptionsAndShifts } from '@/types';

export default {
  title: 'Organisms/MenuList',
  component: MenuList,
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<MenuListProps> = (args) => {
  const [selectedMenuIds, setSelectedMenuIds] = React.useState<number[]>(args.menus.map((menu: Menu) => menu.id).slice(0, 2))

  function handleMenuClick(menu: Menu) {
    setSelectedMenuIds((prev) => {
      const index = prev.indexOf(menu.id)
      if (index === -1) {
        return [...prev, menu.id]
      }
      return prev.filter((id) => id !== menu.id)
    })
  }
  return (
    <div style={{
      width: '100%',
    }}>
      <MenuList {...args} selectedMenuIds={selectedMenuIds} onMenuClick={handleMenuClick} />
    </div>
  )
}

const menus: OrderWithMenuOptionsAndShifts['menuOptions'] = []
for (let i = 0; i < 5; i++) {
  menus.push(fakeData.fakeMenuComplete() as any)
}

export const Editing = Template.bind({});
Editing.args = {
  menus,
  editing: true,
};

export const Viewing = Template.bind({});
Viewing.args = {
  menus,
  editing: false,
};

