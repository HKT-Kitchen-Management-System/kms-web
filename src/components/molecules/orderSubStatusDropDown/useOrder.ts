import { useMemo, useState, useEffect } from "react";
import { OrderSubStatusDropDownProps } from ".";

export function useOrder(props: OrderSubStatusDropDownProps) {
  const [order] = useState<OrderSubStatusDropDownProps['row']>(props.row)

  const currentlyAvailableMealArtists = order.shifts.filter(t => t.request.status === 'APPROVED')

  return {
    order,
    currentlyAvailableMealArtists,
    totalMealArtists: order.shifts.length,
  }
};
