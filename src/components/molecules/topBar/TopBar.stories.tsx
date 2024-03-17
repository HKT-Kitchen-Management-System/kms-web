import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { TopBar, TopBarProps } from './TopBar';
import { Text } from '@/components/atoms/text';

export default {
  title: 'Molecules/TopBar',
  component: TopBar,
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<TopBarProps> = (args) => (
  <div style={{ height: '100vh', width: '100vw' }}>
    <TopBar {...args} />
  </div>
)

export const Primary = Template.bind({});
Primary.args = {
  leftComponent: <Text text='Left' variant='body1' color={'snow'} />,
  rightComponent: <Text text='Right' variant='body1' color={'snow'} />,
};
