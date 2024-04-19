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
import addPicture from '@/../public/addPicture.png';
import placeholderAvatar from '@/../public/placeholderAvatar.svg';

import { sizing } from '@/theme/sizing';
import { validateImageUrl } from '@/utils/validation';

export interface ImageProps {
  image?: ImageType;
  size?: keyof typeof sizing.images
  alt?: string;
  keepAspectRatio?: boolean;
  fill?: boolean;
  width?: string;
  height?: string;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  url?: string;
  placeholder?: ImageType
}

export function Image({ image, size = 'normal', alt, fill = false, width, height, objectFit, url, placeholder }: ImageProps) {
  return (
    <div style={{
      position: 'relative',
      width: width ?? sizing['images'][size].width,
      height: height ?? sizing['images'][size].height,
    }}>
      <NextImage
        alt={alt ?? image ?? ''}
        src={validateImageUrl(url) ? url : imageRegistry[image ? image : placeholder ? placeholder : 'placeholder']}
        fill={fill}
        style={{ objectFit: objectFit ?? 'contain', backgroundRepeat: 'no-repeat' }}

      />
    </div>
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
  addPicture,
  placeholderAvatar,
} as const;


