import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { LoadingScreen, LoadingScreenProps } from '.';
import { fakeShiftComplete } from '../../../../types/fake-data1';

export default {
  title: 'Molecules/LoadingScreen',
  component: LoadingScreen,
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<LoadingScreenProps> = (args) => <LoadingScreen {...args} />;

export const Primary = Template.bind({});
Primary.args = {
};
