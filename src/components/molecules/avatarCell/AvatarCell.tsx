'use client'
import React from 'react';
import { User } from '@prisma/client';
import { Avatar } from '../../atoms/avatar';

export interface AvatarProps {
  src: string | null;
  size?: 'small' | 'normal' | 'large' | 'huge';
  rounded?: boolean;
}

export function AvatarCell(row: User, rowIndex: number, column: any, id: any) {
  return (
    <div key={id} className='p-2'>
      <Avatar rounded size='normal' src={`${row.picture}`} />
    </div>
  )
}
