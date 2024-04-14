import { useEffect, useMemo, useState } from "react";
import { OrderProps } from "../../../components/templates/order";
import { Completed, InProgress, New, Terminated, selectedMenu } from "@/utils/order";
import { Services } from "@/services";
import { useRouter } from 'next/navigation';
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { sendMessage } from "@/services/TwilioService";
import { generateMagicLink } from "@/services/UserService";
import {MyOrdersView} from "@/app/my-orders/MyOrdersView";

export function useOrder(orderInitial: OrderWithMenuOptionsAndShifts) {
  const [order, setOrder] = useState<OrderProps['order']>(orderInitial)
  const router = useRouter()

  useEffect(() => {
    (async () => {
      const latestOrder = await Services.Order.getById(orderInitial.id)
      if (!latestOrder) return
      setOrder(latestOrder)
    })()
  }, [orderInitial.id])

  function onOpenMenuOptions() {
    router.push(`/orders/${order.id}/menus`)
  }

  async function sendConfirmationOfOrderRequestEmail(order: OrderProps['order']) {
    const type = 'confirmation-of-order-request';
    await fetch('/api/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },

      body: JSON.stringify({
        name: order.customer.name,
        email: order.customer.email,
        type: type,
      }),
    });

  }

  async function sendRejectionOfOrderRequestEmail(order: OrderProps['order']) {
    const type = 'rejection-of-order-request';
    await fetch('/api/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },

      body: JSON.stringify({
        name: order.customer.name,
        email: order.customer.email,
        type: type,
      }),
    });
  }

  async function sendCancellationOfOrderEmail(order: OrderProps['order']) {
    const type = 'cancellation-of-order';
    await fetch('/api/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },

      body: JSON.stringify({
        name: order.customer.name,
        email: order.customer.email,
        type: type,
      }),
    });
  }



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
    onOpenMenuOptions,
    currentlyAvailableMealArtists,
    availabeMeals,
    isDisabled,
    totalMealArtists: order.shifts.length,
    onButtonPress: (button: 'accept' | 'reject' | 'seeMealArtists' | 'seeMenuOptions' | 'addEvent' | 'completeOrder' | 'terminateOrder') => {
      switch (button) {
        case 'accept':
          onAccept(order.id, order)
          sendConfirmationOfOrderRequestEmail(order)
          setOrder({ ...order, status: 'WAITING' })
          break
        case 'reject':
          onReject(order.id, order)
          sendRejectionOfOrderRequestEmail(order)
          setOrder({ ...order, status: 'TERMINATED' })
          break
        case 'seeMealArtists':
          router.push(`/orders/${order.id}/availabilities`)
          break
        case 'seeMenuOptions':
          onOpenMenuOptions()
          break
        case 'addEvent':
          router.push(`/orders/${order.id}/events`)
          break
        case 'completeOrder':
          onCompleteOrder(order.id)
          setOrder({ ...order, status: 'COMPLETED' })
          break
        case 'terminateOrder':
          onTerminateOrder(order.id)
          sendCancellationOfOrderEmail(order)
          setOrder({ ...order, status: 'TERMINATED' })
        default:
          break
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

function onAccept(id: number, order: OrderProps['order']) {
  (async () => {
    console.log("onAccept")
    await Services.Order.updateOrderState(id, 'WAITING')
    await Services.Shift.createShifts(id)
    const newOrder = await Services.Order.getById(order.id)
    if (!newOrder) return
    await createMessage(newOrder)
  })()
}

async function createMessage(order: OrderProps['order']) {
  console.log('createMessage')
  console.log('order', order)
  console.log("shifts", order.shifts)
  for (const shift of order.shifts) {
    const mealArtist = shift.mealArtist
    console.log('mealArtist', mealArtist)
    if (process.env.NEXT_PUBLIC_TEST_PHONE && process.env.NEXT_PUBLIC_TEST_MEAL_ARTIST_ID) {
      if (mealArtist.id !== parseInt(process.env.NEXT_PUBLIC_TEST_MEAL_ARTIST_ID)) continue
      mealArtist.internationalPhone = process.env.NEXT_PUBLIC_TEST_PHONE
    }
    if (mealArtist.internationalPhone) {
      const magicLink = await generateMagicLink(mealArtist, shift.id)
      console.log('magicLink', magicLink)
      if (process.env.NEXT_PUBLIC_SMS_DISABLED) {
        console.log('SMS_DISABLED')
        return
      } else {
        console.log('SMS_ENABLED')
        const message = `Hi ${mealArtist.firstName}, you have a new availability request. Please respond here: ${magicLink} Thanks, Her Kitchen Table`
        await sendMessage(mealArtist.internationalPhone, message)
      }
    }
  }
}

function onReject(id: number, order: OrderProps['order']) {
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

