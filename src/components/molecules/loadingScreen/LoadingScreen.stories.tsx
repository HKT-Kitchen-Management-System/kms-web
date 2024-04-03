import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { LoadingScreen } from '.';

export default {
  title: 'Molecules/LoadingScreen',
  component: LoadingScreen,
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<{}> = (args) => <LoadingScreen {...args} />;

export const Primary = Template.bind({});
Primary.args = {
};
