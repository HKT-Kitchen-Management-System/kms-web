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

export function SubStatusChipCell(props: ChipCellProps) {
  return (
    <div key={`${props.id}-${props.rowIndex}-chip`}>
      <Chip left={props.left} label={props.row.substatus} type={'gray'} size='large' />
    </div>
  );
}
