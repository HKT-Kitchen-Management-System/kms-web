'use client';
import { Avatar } from '@/components/atoms/avatar';
import { Meal } from '@prisma/client';
import * as React from 'react';

export function ImageCell(row: Meal, rowIndex: number, column: any, id: any) {
  return (
    <div key={id} className='p-2'>
      <Avatar size='huge' src={row.picture} />
    </div>
  );
}
