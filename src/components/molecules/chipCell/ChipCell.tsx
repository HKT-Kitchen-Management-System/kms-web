'use client';
import { Chip } from '@/components/atoms/chip';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import * as React from 'react';

interface ChipCellProps {
  row: OrderWithMenuOptionsAndShifts;
  rowIndex: number;
  column: any;
  id: string | number;
  left?: boolean;
}

export function ChipCell(props: ChipCellProps) {
  return (
    <div key={`${props.id}-${props.rowIndex}-chip`}>
      <Chip left={props.left} label={props.row.status} type={props.row.status == 'NEW' ? 'blue' : props.row.status == 'WAITING' ? 'gray' : props.row.status == 'COMPLETED' ? 'purple' : props.row.status == 'TERMINATED' ? 'red' : props.row.status == 'IN_PROGRESS' ? 'orange' : 'green'} size='large' />
    </div>
  );
}
