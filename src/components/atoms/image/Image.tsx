'use client'
import React from 'react';
import NextImage from 'next/image';
import hktLogo from '@/../public/hktLogo.svg';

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
} as const;


