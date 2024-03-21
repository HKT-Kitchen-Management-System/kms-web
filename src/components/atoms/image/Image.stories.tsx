import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { Image, ImageProps } from './Image';

export default {
  title: 'Atoms/Image',
  component: Image,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'dark',
      values: [
        {
          name: 'light',
          value: '#f5f5f5',
        },
        {
          name: 'dark',
          value: '#333',
        },
      ],
    },
  },
  tags: ['autodocs'],
} as Meta;

const Template: StoryFn<ImageProps> = (args) => <Image alt='demo image' {...args} />;

export const Sm = Template.bind({});
Sm.args = {
  image: 'hktLogo',
  size: 'sm',
};

export const Xs = Template.bind({});
Xs.args = {
  image: 'hktLogo',
  size: 'xs',
};

export const Small = Template.bind({});
Small.args = {
  image: 'hktLogo',
  size: 'small',
};

export const Normal = Template.bind({});
Normal.args = {
  image: 'hktLogo',
  size: 'normal',
};

export const Lg = Template.bind({});
Lg.args = {
  image: 'hktLogo',
  size: 'lg',
};

export const Huge = Template.bind({});
Huge.args = {
  image: 'hktLogo',
  size: 'huge',
};

export const Wide = Template.bind({});
Wide.args = {
  image: 'hktLogo',
  size: 'wide',
};
