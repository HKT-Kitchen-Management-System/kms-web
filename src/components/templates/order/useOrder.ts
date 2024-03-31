import { useMemo } from "react";
import { OrderProps } from ".";
import { Completed, InProgress, New, Terminated, selectedMenu } from "@/utils/order";

export function useOrder(props: OrderProps) {
  const { order } = props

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
    currentlyAvailableMealArtists,
    availabeMeals,
    isDisabled,
    totalMealArtists: order.shifts.length,
    onButtonPress: (button: 'accept' | 'reject' | 'seeMealArtists' | 'seeMenuOptions' | 'addEvent' | 'completeOrder' | 'terminateOrder') => {
      switch (button) {
        case 'accept':
          return onAccept
        case 'reject':
          return onReject
        case 'seeMealArtists':
          return onSeeMealArtists
        case 'seeMenuOptions':
          return props.onOpenMenuOptions
        case 'addEvent':
          return onAddEvent
        case 'completeOrder':
          return onCompleteOrder
        case 'terminateOrder':
          return onTerminateOrder
        default:
          return () => { }
      }
    }
  };
}

function isSeeMenuOptionsDisabled(order: OrderProps['order']) {
  if (Completed(order)) return false
  if (Terminated(order)) return false
  if (New(order)) return true
  if (InProgress(order)) return false
  if (!enoughMeals(order)) return true
  return false
}

function enoughMeals(order: OrderProps['order']) {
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

function isAddEventDisabled(order: OrderProps['order']): boolean {
  if (order.event) return false
  return true
}

function isCompleteOrderDisabled(order: OrderProps['order']): boolean {
  if (!selectedMenu(order)) return true
  return false
}

function isTerminateOrderDisabled(order: OrderProps['order']): boolean {
  return order.status === 'NEW'
}

function isSeeMealArtistsDisabled(order: OrderProps['order']): boolean {
  return order.status === 'NEW'
}

function onAccept() {
  console.log("onAccept")
}
function onReject() {
  console.log("onReject")
}

function onSeeMealArtists() {
  console.log("onSeeMealArtists")
}

function onSeeMenuOptions() {
  console.log("onSeeMenuOptions")
}
function onAddEvent() {
  console.log("onAddEvent")
}

function onCompleteOrder() {
  console.log("onCompleteOrder")
}

function onTerminateOrder() {
  console.log("onTerminateOrder")
}
