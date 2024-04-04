'use client';
import { Chip } from '@/components/atoms/chip';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import * as React from 'react';

export function ChipCell(row: OrderWithMenuOptionsAndShifts, rowIndex: number, column: any, id: string | number) {
  return (
    <div key={`${id}-${rowIndex}-chip`}>
      <Chip label={row.status} type={row.status == 'NEW' ? 'blue' : row.status == 'WAITING' ? 'gray' : row.status == 'COMPLETED' ? 'purple' : row.status == 'TERMINATED' ? 'red' : row.status == 'IN_PROGRESS' ? 'orange' : 'green'} size='large' />
    </div>
  );
}
