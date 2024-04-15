'use client';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import { OrderStatusToolTip } from '@/components/molecules/orderStatusToolTip';
import * as React from 'react';
import { useOrder } from "./useOrder";
import { ChipCell } from "@/components/molecules/chipCell";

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
      <OrderStatusToolTip key={`${props.id}-${props.rowIndex}-tooltip`} minMealArtistsRequired={props.row.minMealArtistsRequired} currentlyAvailableMealArtists={order.currentlyAvailableMealArtists.length} status={order.order.status} totalMealArtists={order.totalMealArtists}>
        <ChipCell left={props.left} key={`${props.id}-${props.rowIndex}-chipcell`} row={props.row} rowIndex={props.rowIndex} column={props.column} id={props.id} />
      </OrderStatusToolTip>
    </div>
  );
}
