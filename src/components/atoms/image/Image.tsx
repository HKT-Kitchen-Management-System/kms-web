'use client'
import React from 'react';
import NextImage from 'next/image';
import hktLogo from '@/../public/hktLogo.svg';
import placeholder from '@/../public/placeholder.svg';
import graphic1 from '@/../public/graphic1.svg';
import graphic2 from '@/../public/graphic2.svg';
import graphic3 from '@/../public/graphic3.svg';
import graphic4 from '@/../public/graphic4.svg';
import graphic5 from '@/../public/graphic5.svg';
import graphic6 from '@/../public/graphic6.svg';
import graphic7 from '@/../public/graphic7.svg';
import graphic8 from '@/../public/graphic8.svg';
import graphic9 from '@/../public/graphic9.svg';
import graphic10 from '@/../public/graphic10.svg';
import graphic11 from '@/../public/graphic11.svg';

import { sizing } from '@/theme/sizing';

export interface ImageProps {
  image: ImageType;
  size?: keyof typeof sizing.images
  alt?: string;
  keepAspectRatio?: boolean;
  fill?: boolean;
}

export function Image({ image, size = 'normal', alt, fill = false }: ImageProps) {
  return (
    <NextImage
      width={sizing.images[size].width}
      height={sizing.images[size].height}
      alt={alt ?? image}
      src={imageRegistry[image]}
      fill={fill}
      style={{ objectFit: 'contain', backgroundRepeat: 'no-repeat' }}
    />
  );
}

export type ImageType = keyof typeof imageRegistry;

const imageRegistry = {
  hktLogo,
  placeholder,
  graphic1,
  graphic2,
  graphic3,
  graphic4,
  graphic5,
  graphic6,
  graphic7,
  graphic8,
  graphic9,
  graphic10,
  graphic11,
} as const;


