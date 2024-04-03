'use client';
import { Chip } from '@/components/atoms/chip';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import { OrderStatusToolTip } from '@/components/molecules/orderStatusToolTip';
import * as React from 'react';
import { useOrder } from "./useOrder";

export interface OrderStatusCellProps {
  row: OrderWithMenuOptionsAndShifts,
  rowIndex: number,
  column: any,
  id: any,
}

export function OrderStatusCell(props: OrderStatusCellProps) {
  const row = useOrder(props)
  return (
    <OrderStatusToolTip minMealArtistsRequired={row.order.minMealArtistsRequired} currentlyAvailableMealArtists={row.currentlyAvailableMealArtists.length} status={row.order.status} totalMealArtists={row.totalMealArtists}>
      <div key={`${props.id}-${props.rowIndex}-chip`}>
        <Chip label={props.row.status} type={props.row.status == 'NEW' ? 'blue' : props.row.status == 'WAITING' ? 'gray' : props.row.status == 'COMPLETED' ? 'purple' : props.row.status == 'TERMINATED' ? 'red' : props.row.status == 'IN_PROGRESS' ? 'orange' : 'green'} size='large' />
      </div>
    </OrderStatusToolTip>
  );
}
