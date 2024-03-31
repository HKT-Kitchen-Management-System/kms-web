'use client'
import React from 'react';
import Image from 'next/image';
import { colors } from '@/theme';

export interface AvatarProps {
  src: string;
  size?: 'small' | 'normal' | 'large' | 'huge';
  rounded?: boolean;
}

export function Avatar(props: AvatarProps) {
  return (
    <div>
      <Image
        alt={''}
        src={props.src}
        width={props.size === 'small' ? 40 : props.size === 'normal' ? 60 : props.size === 'huge' ? 150 : 80}
        height={props.size === 'small' ? 40 : props.size === 'normal' ? 60 : props.size === 'huge' ? 150 : 80}
        style={{ objectFit: 'cover', backgroundRepeat: 'no-repeat', borderRadius: props.rounded ? '100%' : 0, borderWidth: 3, borderColor: colors.teal }}
        placeholder="blur"
        blurDataURL={"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkXzmxHgADwgHCYen2vgAAAABJRU5ErkJggg=="}
      />
    </div>
  );
}

