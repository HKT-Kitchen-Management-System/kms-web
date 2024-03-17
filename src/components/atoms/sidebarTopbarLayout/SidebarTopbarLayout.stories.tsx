import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { SidebarTopbarLayout, SidebarTopbarLayoutProps } from './SidebarTopbarLayout';
import { Text } from '../text';

export default {
  title: 'Atoms/SidebarTopbarLayout',
  component: SidebarTopbarLayout,
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<SidebarTopbarLayoutProps> = (args) => (
  <div className='h-screen w-screen'>
    <SidebarTopbarLayout
      mobile={args.mobile}
      sidebar={
        <div className='h-full bg-background'><Text text='Sidebar' color={'snow'} variant='body1' /></div>
      }
      topbar={
        <div className='w-full bg-background'><Text text='topbar' color={'snow'} variant='body1' /></div>

      }
    >
      <div>Content</div>
    </SidebarTopbarLayout>
  </div>
)

export const Primary = Template.bind({});
Primary.args = {
};

export const Mobile = Template.bind({});
Mobile.args = {
  mobile: true
};
