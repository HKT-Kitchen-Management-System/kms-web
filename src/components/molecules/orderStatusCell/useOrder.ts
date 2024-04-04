import { useMemo, useState, useEffect } from "react";
import { OrderStatusCellProps } from ".";

export function useOrder(props: OrderStatusCellProps) {
  const [order] = useState<OrderStatusCellProps['row']>(props.row)

  const currentlyAvailableMealArtists = order.shifts.filter(t => t.request.status === 'APPROVED')

  return {
    order,
    currentlyAvailableMealArtists,
    totalMealArtists: order.shifts.length,
  }
};
