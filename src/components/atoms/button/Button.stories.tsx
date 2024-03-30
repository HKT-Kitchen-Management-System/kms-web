import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Button, ButtonProps } from './Button';

export default {
  title: 'Atoms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<ButtonProps> = (args) => <Button {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  text: "Click Me!",
  onClick: () => { alert('clicked') },
};

export const Icon = Template.bind({});
Icon.args = {
  text: "Click Me!",
  onClick: () => { alert('clicked') },
  iconLeft: 'Edit',
  iconRight: 'Edit'
};

export const Floating = Template.bind({});
Floating.args = {
  text: "Click Me!",
  onClick: () => { alert('clicked') },
  floating: true
};

export const Loading = Template.bind({});
Loading.args = {
  text: "Click Me!",
  loading: true,
  onClick: () => { alert('clicked') },
};

export const Disabled = Template.bind({});
Disabled.args = {
  text: "Click Me!",
  disabled: true,
  onClick: () => { },
};

export const FullWidth = Template.bind({});
FullWidth.args = {
  text: "Click Me!",
  onClick: () => { },
  fullWidth: true,
};
