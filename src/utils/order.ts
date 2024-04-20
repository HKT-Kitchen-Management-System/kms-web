import { OrderProps } from "@/components/templates/order"
import { Services } from "@/services"
import { sendMessage } from "@/services/TwilioService"
import { generateMagicLink } from "@/services/UserService"
import { OrderWithMenuOptionsAndShifts } from "@/types"

export function selectedMenu(order: OrderProps['order']) {
  return order.selectedMenus.length > 0
}

export function InProgress(order: OrderProps['order']): boolean {
  return order.status === 'IN_PROGRESS'
}
export function New(order: OrderProps['order']): boolean {
  return order.status === 'NEW'
}
export function Waiting(order: OrderProps['order']): boolean {
  return order.status === 'WAITING'
}

export function Completed(order: OrderProps['order']): boolean {
  return order.status === 'COMPLETED'
}

export function Terminated(order: OrderProps['order']): boolean {
  return order.status === 'TERMINATED'
}


export function getAvailableCounts(row: OrderWithMenuOptionsAndShifts): { available: number, unavailable: number, noResponse: number } {
  let available = 0;
  let unavailable = 0;
  let noResponse = 0;
  for (const shift of row.shifts) {
    if (shift.request.status === 'APPROVED') {
      available++;
    }
    if (shift.request.status === 'REJECTED') {
      unavailable++;
    }
    if (shift.request.status === 'PENDING') {
      noResponse++;
    }
  }
  return { available, unavailable, noResponse };
}

export async function sendAvailabilityQueries(order: OrderWithMenuOptionsAndShifts): Promise<void> {
  console.log('sendAvailabilityQueries')
  return Services.Shift.deleteShifts(order.id)
    .then(() => Services.Shift.createShifts(order.id))
    .then(() => Services.Order.getById(order.id))
    .then((o: OrderWithMenuOptionsAndShifts | null) => sendAvailabilityQuerySmsMessages(o))
}

export async function sendAvailabilityQuerySmsMessages(order: OrderProps['order'] | null): Promise<void> {
  if (!order) {
    console.log('sendAvailabilityQuerySmsMessages: order is null')
    return
  }
  for (const shift of order.shifts) {
    sendAvailabilityQueriesToMealArtist(shift)
  }
}

export async function sendAvailabilityQueriesToMealArtist(shift: OrderProps['order']['shifts'][0]) {
  const mealArtist = shift.mealArtist
  if (!mealArtist.active) {
    console.log('mealArtist is not active, skipping', mealArtist)
    return
  }
  console.log('mealArtist', mealArtist)
  if (process.env.NEXT_PUBLIC_TEST_PHONE && process.env.NEXT_PUBLIC_TEST_MEAL_ARTIST_ID) {
    console.log('Test phone and meal artist id detected')
    if (mealArtist.id !== parseInt(process.env.NEXT_PUBLIC_TEST_MEAL_ARTIST_ID)) return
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
      await sendMessage(mealArtist.internationalPhone, buildSmsMessage(magicLink, mealArtist.firstName))
    }
  }
}

function buildSmsMessage(magicLink: string | null, name: string | null) {
  if (!magicLink) return `Hi, you have a new availability request. Please Sign in here to respond ${process.env.BASE_URL}/sign-in. Thanks, Her Kitchen Table`
  if (!name) return `Hi, you have a new availability request. Please respond here: ${magicLink} Thanks, Her Kitchen Table`
  return `Hi ${name}, you have a new availability request. Please respond here: ${magicLink} Thanks, Her Kitchen Table`
}

export async function userHasActiveShifts(clerkId: string | null): Promise<boolean> {
  if (!clerkId) return false
  const shifts = await Services.Shift.getActiveShiftsByMealArtistId(clerkId).catch((e) => { console.error(e) })
  if (!shifts) return false
  console.log('shifts', shifts)
  return shifts.length > 0
}


export const substatusMap = {
  'AWAITING_MEALS': "AWAITING MEALS",
  'AWAITING_MEAL_ARTISTS': "AWAITING MEAL ARTISTS",
  'AWAITING_CUSTOMER': "AWAITING CUSTOMER",
  'AWAITING_HKT': "AWAITING HKT",
  'BLOCKED': "BLOCKED",
  'DELIVERY_UNCONFIRMED': "DELIVERY UNCONFIRMED",
  'DELIVERY_CONFIRMED': "DELIVERY CONFIRMED",
  'NONE': "NONE",
}

export const suubstatusMapReverse = {
  "AWAITING MEALS": 'AWAITING_MEALS',
  "AWAITING MEAL ARTISTS": 'AWAITING_MEAL_ARTISTS',
  "AWAITING CUSTOMER": 'AWAITING_CUSTOMER',
  "AWAITING HKT": 'AWAITING_HKT',
  "BLOCKED": 'BLOCKED',
  "DELIVERY UNCONFIRMED": 'DELIVERY_UNCONFIRMED',
  "DELIVERY CONFIRMED": 'DELIVERY_CONFIRMED',
  "NONE": 'NONE',
}
