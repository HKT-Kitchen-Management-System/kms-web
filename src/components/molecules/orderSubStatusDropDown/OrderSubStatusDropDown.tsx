'use client';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import * as React from 'react';
import { useOrder } from "./useOrder";
import { SubStatusChipCell } from '../subStatusChipCell';

export interface OrderSubStatusDropDownProps {
  row: OrderWithMenuOptionsAndShifts,
  rowIndex: number,
  column: any,
  id: any,
  left?: boolean
}

export function OrderSubStatusDropDown(props: OrderSubStatusDropDownProps) {
  const order = useOrder(props)
  return (
    <div key={`${props.id}-${props.rowIndex}-chip`}>
      <SubStatusChipCell left={props.left} key={`${props.id}-${props.rowIndex}-chipcell`} row={props.row} rowIndex={props.rowIndex} column={props.column} id={props.id} />
    </div>
  );
}
