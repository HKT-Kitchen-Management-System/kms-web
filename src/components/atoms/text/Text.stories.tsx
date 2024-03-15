import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Text, TextProps } from '.';

export default {
  title: 'Atoms/Text',
  component: Text,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<TextProps> = (args) => <Text {...args} />;

export const Body1 = Template.bind({});
Body1.args = {
  variant: 'body1',
  text: 'Hello World!',
};

export const Body2 = Template.bind({});
Body2.args = {
  variant: 'body2',
  text: 'Hello World!',
};

export const Caption = Template.bind({});
Caption.args = {
  variant: 'caption',
  text: 'Hello World!',
}

export const Button = Template.bind({});
Button.args = {
  variant: 'button',
  text: 'Hello World!',
}

export const Overline = Template.bind({});
Overline.args = {
  variant: 'overline',
  text: 'Hello World!',
}

export const Subtitle1 = Template.bind({});
Subtitle1.args = {
  variant: 'subtitle1',
  text: 'Hello World!',
}

export const Subtitle2 = Template.bind({});
Subtitle2.args = {
  variant: 'subtitle2',
  text: 'Hello World!',
}

export const H6 = Template.bind({});
H6.args = {
  variant: 'h6',
  text: 'Hello World!',
}

export const H5 = Template.bind({});
H5.args = {
  variant: 'h5',
  text: 'Hello World!',
}

export const H4 = Template.bind({});
H4.args = {
  variant: 'h4',
  text: 'Hello World!',
}

export const H3 = Template.bind({});
H3.args = {
  variant: 'h3',
  text: 'Hello World!',
}
export const H2 = Template.bind({});
H2.args = {
  variant: 'h2',
  text: 'Hello World!',
}
export const H1 = Template.bind({});
H1.args = {
  variant: 'h1',
  text: 'Hello World!',
}
