'use client';
import { Icon } from '@/components/atoms/icon';
import * as React from 'react';

export function IconCell(row: any, rowIndex: number, column: any, id: any) {
  return (
    <div key={id}>
      <Icon icon='InfoIcon' color='black' />
    </div>
  );
}
