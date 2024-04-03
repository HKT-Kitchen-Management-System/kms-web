import { useMemo, useState } from "react";
import { OrderStatusCellProps } from ".";
import { Completed, InProgress, New, Terminated, selectedMenu } from "@/utils/order";
import { Services } from "@/services";
import { useRouter, useSearchParams } from 'next/navigation';

export function useOrder(props: OrderStatusCellProps) {
  const [order, setOrder] = useState<OrderStatusCellProps['row']>(props.row)
  const router = useRouter()

  const currentlyAvailableMealArtists = useMemo(() => {
    return order.shifts.filter(t => t.request.status === 'APPROVED')
  }, [order])

  const availabeMeals = useMemo(() => {
    const meals: any = []
    if (!currentlyAvailableMealArtists) return meals
    for (let i = 0; i < currentlyAvailableMealArtists?.length; i++) {
      if (!currentlyAvailableMealArtists[i].mealArtist.meals) continue
      for (let j = 0; j < currentlyAvailableMealArtists[i].mealArtist.meals?.length; j++) {
        meals.push(currentlyAvailableMealArtists[i].mealArtist.meals[j])
      }
    }
    return meals
  }, [currentlyAvailableMealArtists])

  function isDisabled(button: 'seeMealArtists' | 'seeMenuOptions' | 'addEvent' | 'completeOrder' | 'terminateOrder') {
    switch (button) {
      case 'seeMealArtists':
        return isSeeMealArtistsDisabled(order)
      case 'seeMenuOptions':
        return isSeeMenuOptionsDisabled(order)
      case 'addEvent':
        return isAddEventDisabled(order)
      case 'completeOrder':
        return isCompleteOrderDisabled(order)
      case 'terminateOrder':
        return isTerminateOrderDisabled(order)
    }
  }

  return {
    order,
    currentlyAvailableMealArtists,
    availabeMeals,
    isDisabled,
    totalMealArtists: order.shifts.length,
    onButtonPress: (button: 'accept' | 'reject' | 'seeMealArtists' | 'seeMenuOptions' | 'addEvent' | 'completeOrder' | 'terminateOrder') => {
      switch (button) {
        case 'accept':
          onAccept(order.id)
          setOrder({ ...order, status: 'WAITING' })
          break
        case 'reject':
          onReject(order.id)
          setOrder({ ...order, status: 'TERMINATED' })
          break
        case 'seeMealArtists':
          router.push(`/orders/${order.id}/availabilities`)
          break
        // case 'seeMenuOptions':
        //   props.onOpenMenuOptions()
        //   break
        case 'addEvent':
          router.push(`/orders/${order.id}/events`)
          break
        case 'completeOrder':
          onCompleteOrder(order.id)
          setOrder({ ...order, status: 'COMPLETED' })
          break
        case 'terminateOrder':
          onTerminateOrder(order.id)
          setOrder({ ...order, status: 'TERMINATED' })
        default:
          break
      }
    }
  };
}

function isSeeMenuOptionsDisabled(order: OrderStatusCellProps['row']) {
  if (Completed(order)) return false
  if (Terminated(order)) return false
  if (New(order)) return true
  if (InProgress(order)) return false
  if (!enoughMeals(order)) return true
  return false
}

function enoughMeals(order: OrderStatusCellProps['row']) {
  const meals: any = []
  const currentlyAvailableMealArtists = order.shifts.filter(t => t.request.status === 'APPROVED')
  if (!currentlyAvailableMealArtists) return meals
  for (let i = 0; i < currentlyAvailableMealArtists?.length; i++) {
    if (!currentlyAvailableMealArtists[i].mealArtist.meals) continue
    for (let j = 0; j < currentlyAvailableMealArtists[i].mealArtist.meals?.length; j++) {
      meals.push(currentlyAvailableMealArtists[i].mealArtist.meals[j])
    }
  }
  return meals.length > 0
}

function isAddEventDisabled(order: OrderStatusCellProps['row']): boolean {
  if (order.event) return false
  return true
}

function isCompleteOrderDisabled(order: OrderStatusCellProps['row']): boolean {
  if (!selectedMenu(order)) return true
  return false
}

function isTerminateOrderDisabled(order: OrderStatusCellProps['row']): boolean {
  return order.status === 'NEW'
}

function isSeeMealArtistsDisabled(order: OrderStatusCellProps['row']): boolean {
  return order.status === 'NEW'
}

function onAccept(id: number) {
  (async () => {
    console.log("onAccept")
    await Services.Order.updateOrderState(id, 'WAITING')
  })()
}
function onReject(id: number) {
  (async () => {
    console.log("onReject")
    await Services.Order.updateOrderState(id, 'TERMINATED')
  })()
}

function onSeeMealArtists() {
  console.log("onSeeMealArtists")
}

function onSeeMenuOptions() {
  console.log("onSeeMenuOptions")
}
function onAddEvent(id: number) {
  console.log("onAddEvent")
}

function onCompleteOrder(id: number) {
  (async () => {
    console.log("onCompleteOrder")
    await Services.Order.updateOrderState(id, 'COMPLETED')
  })()
}

function onTerminateOrder(id: number) {
  (async () => {
    console.log("onTerminateOrder")
    await Services.Order.updateOrderState(id, 'TERMINATED')
  })()
}
