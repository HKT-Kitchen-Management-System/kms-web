import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { ButtonWrapper, ButtonWrapperProps } from './ButtonWrapper';
import { Image } from '../image/Image';

export default {
  title: 'Atoms/ButtonWrapper',
  component: ButtonWrapper,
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

const Template: StoryFn<ButtonWrapperProps> = (args) => (
  <ButtonWrapper {...args}>
    <Image alt='demo-image 1' image='hktLogo' />
  </ButtonWrapper>
)

export const Primary = Template.bind({});
Primary.args = {
  onClick: () => { alert('clicked') },
};

export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
  onClick: () => { },
};
