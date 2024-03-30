import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { ToolTip, ToolTipProps } from './ToolTip';

export default {
  title: 'Molecules/ToolTip',
  component: ToolTip,
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<ToolTipProps> = (args) => (
  <div style={{ height: '100vh', width: '100vw' }}>
    <ToolTip {...args} />
  </div>
)

export const Primary = Template.bind({});
Primary.args = {
};
