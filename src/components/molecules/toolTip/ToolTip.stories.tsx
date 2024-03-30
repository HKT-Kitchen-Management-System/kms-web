import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { ToolTip, ToolTipProps } from './ToolTip';
import { Image } from '@/components/atoms/image/Image';

export default {
  title: 'Molecules/ToolTip',
  component: ToolTip,
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<ToolTipProps> = (args) => (
  <div>
    <ToolTip {...args}>
      <Image alt='demo' image='graphic1' size='lg' />
    </ToolTip>
  </div>
)

export const Primary = Template.bind({});
Primary.args = {
  text: ['Atleast 10 meal artists must', 'be available to view menus'],
};
export const Disabled = Template.bind({});
Disabled.args = {
  text: ['Atleast 10 meal artists must', 'be available to view menus'],
  disabled: true,
};
