import { useEffect, useMemo, useState } from "react";
import { OrderProps } from "../../../components/templates/order";
import { Completed, InProgress, New, Terminated, selectedMenu, sendAvailabilityQueries } from "@/utils/order";
import { Services } from "@/services";
import { useRouter } from 'next/navigation';
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { validateEmail, validateOptionalTextInput, validateQuantity, validateRequiredTextInput } from "@/utils/validation";
import dayjs, { Dayjs } from "dayjs";
import { SubStatus } from "@prisma/client";

export function useOrder(orderInitial: OrderWithMenuOptionsAndShifts) {
  const [order, setOrder] = useState<OrderProps['order']>(orderInitial)
  const [customerName, setCustomerName] = useState<string>(order.customer.name)
  const [customerEmail, setCustomerEmail] = useState<string>(order.customer.email)
  const [eventName, setEventName] = useState<string>(order.event?.type ?? '')
  const [quantity, setQuantity] = useState<number>(order.numberOfPeople)
  const [deliveryLocation, setDeliveryLocation] = useState<string>(order.location ?? '')
  const [mealType, setMealType] = useState<string>(order.mealTimeCategory ?? '')
  const [quisinePreference, setQuisinePreference] = useState<string>(order.preferedCuisine ?? '')
  const [dietaryRequirements, setDietaryRequirements] = useState<string>(order.dietaryRequirements ?? '')
  const [hktNotes, setHktNotes] = useState<string>(order.notes ?? '')
  const [deliveryDate, setDeliveryDate] = useState<Dayjs | null>(dayjs(order.event?.start) ?? null)
  const [message, setMessage] = useState<string>(order.message ?? '')
  const [selectedSubstatus, setSelectedSubstatus] = useState<SubStatus>(order.substatus)
  const substatusOptions: SubStatus[] = useMemo(() => {
    const options: SubStatus[] = ['NONE']
    if (order.status === 'NEW') return options
    if (order.status === 'COMPLETED') return options
    if (order.status === 'TERMINATED') return options
    if (order.status === 'WAITING') {
      options.push('AWAITING_MEALS')
      options.push('AWAITING_MEAL_ARTISTS')
    } else if (order.status === 'IN_PROGRESS') {
      options.push('BLOCKED')
      options.push('DELIVERY_UNCONFIRMED')
      options.push('DELIVERY_CONFIRMED')
    } else if (order.status === 'READY') {
      options.push('AWAITING_CUSTOMER')
      options.push('AWAITING_HKT')
    }
    return options
  }, [order])
  const router = useRouter()

  const showSave = useMemo(() => {
    if (order.status === 'NEW') return false
    if (
      order.customer.name === customerName
      && order.customer.email === customerEmail
      && order.event?.type === eventName
      && order.numberOfPeople === quantity
      && order.location === deliveryLocation
      && order.mealTimeCategory === mealType
      && order.preferedCuisine === quisinePreference
      && order.dietaryRequirements === dietaryRequirements
      && order.notes === hktNotes
      && dayjs(order.event?.start).isSame(dayjs(deliveryDate))
      && order.message === message
      && order.substatus === selectedSubstatus
    ) return false
    return true

  }, [customerName, customerEmail, eventName, quantity, deliveryLocation, mealType, quisinePreference, dietaryRequirements, hktNotes, deliveryDate, message, order, selectedSubstatus])
  const canSave = useMemo(() => {
    if (!validateRequiredTextInput(customerName)) return false
    if (!validateEmail(customerEmail)) return false
    if (!validateRequiredTextInput(eventName)) return false
    if (!validateQuantity(quantity)) return false
    if (!validateRequiredTextInput(deliveryLocation)) return false
    if (!validateRequiredTextInput(mealType)) return false
    if (!validateRequiredTextInput(quisinePreference)) return false
    if (!validateOptionalTextInput(dietaryRequirements)) return false
    if (!validateOptionalTextInput(hktNotes)) return false
    if (!deliveryDate) return false
    if (!validateOptionalTextInput(message)) return false
    return true

  }, [customerName, customerEmail, eventName, quantity, deliveryLocation, mealType, quisinePreference, dietaryRequirements, hktNotes, deliveryDate, message, order, selectedSubstatus])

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

  function isDisabled(button: 'seeMealArtists' | 'seeMenuOptions' | 'addEvent' | 'completeOrder' | 'terminateOrder' | 'startOrder') {
    switch (button) {
      case 'startOrder':
        return isStartOrderDisabled(order)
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

  function isStartOrderDisabled(order: OrderProps['order']) {
    return false
  }

  function handleStartOrder() {
    (async () => {
      await Services.Order.updateOrderState(order.id, 'IN_PROGRESS')
      const newOrder = await Services.Order.getById(order.id)
      if (!newOrder) return
      setOrder(newOrder)
    })()
  }

  function handleSave() {
    (async () => {
      await Services.Order.updateOrder(order.id, {
        customer: {
          update: {
            name: customerName,
            email: customerEmail
          }
        },
        event: {
          update: {
            start: deliveryDate?.toISOString()
          }
        },
        numberOfPeople: quantity,
        location: deliveryLocation,
        message,
        mealTimeCategory: mealType,
        substatus: selectedSubstatus,
        preferedCuisine: quisinePreference,
        dietaryRequirements,
        notes: hktNotes
      })
      const newOrder = await Services.Order.getById(order.id)
      if (!newOrder) return
      setOrder(newOrder)
    })()
  }

  const ord: OrderProps = {
    substatusOptions,
    selectedSubstatus: { value: selectedSubstatus, setValue: setSelectedSubstatus, isValid: () => true },
    showSave,
    canSave,
    handleSave,
    customerName: { value: customerName, setValue: setCustomerName, isValid: () => validateRequiredTextInput(customerName) },
    customerEmail: { value: customerEmail, setValue: setCustomerEmail, isValid: () => validateEmail(customerEmail) },
    eventName: { value: eventName, setValue: setEventName, isValid: () => validateRequiredTextInput(eventName) },
    quantity: { value: quantity, setValue: setQuantity, isValid: () => validateQuantity(quantity) },
    deliveryLocation: { value: deliveryLocation, setValue: setDeliveryLocation, isValid: () => validateRequiredTextInput(deliveryLocation) },
    mealType: { value: mealType, setValue: setMealType, isValid: () => validateRequiredTextInput(mealType) },
    quisinePreference: { value: quisinePreference, setValue: setQuisinePreference, isValid: () => validateRequiredTextInput(quisinePreference) },
    dietaryRequirements: { value: dietaryRequirements, setValue: setDietaryRequirements, isValid: () => validateOptionalTextInput(dietaryRequirements) },
    hktNotes: { value: hktNotes, setValue: setHktNotes, isValid: () => validateOptionalTextInput(hktNotes) },
    deliveryDate: { value: deliveryDate, setValue: setDeliveryDate, isValid: () => true },
    message: { value: message, setValue: setMessage, isValid: () => validateOptionalTextInput(message) },
    order,
    onOpenMenuOptions,
    currentlyAvailableMealArtists,
    availabeMeals,
    isDisabled,
    totalMealArtists: order.shifts.length,
    onButtonPress: (button: 'accept' | 'reject' | 'seeMealArtists' | 'seeMenuOptions' | 'addEvent' | 'completeOrder' | 'terminateOrder' | 'startOrder') => {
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
          break
        case 'startOrder':
          handleStartOrder()
          break
        default:
          break
      }
    }
  };
  return ord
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
    await sendAvailabilityQueries(order)
  })()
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

