'use client';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import * as React from 'react';
import { ChipCell } from "@/components/molecules/chipCell";

export interface OrderStatusCellProps {
  row: OrderWithMenuOptionsAndShifts,
  rowIndex: number,
  column: any,
  id: any,
  left?: boolean
}

export function OrderStatusCell(props: OrderStatusCellProps) {
  return (
    <div key={`${props.id}-${props.rowIndex}-chip`}>
      <ChipCell left={props.left} key={`${props.id}-${props.rowIndex}-chipcell`} row={props.row} rowIndex={props.rowIndex} column={props.column} id={props.id} />
    </div>
  );
}
