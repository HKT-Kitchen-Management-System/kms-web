import ApplicationError from "@/error";
import * as fakeData from '@/../types/fake-data';
import { fakeMenusWithItems } from '@/../types/customFakeData';
import { Services } from "@/services";
import { auth } from "@clerk/nextjs";
import { Meal, Menu, User } from "@prisma/client";
import { MenuListView } from "./MenuListView";
import { MenuWithItems } from "@/types";

export default async function Page({ params }: { params: { orderId: string } }) {
  const { userId } = auth()
  let user: User | null = null
  if (userId) {
    try {
      user = await Services.User.getOrCreateOrUpdateUser()
      console.log('user', user)
    } catch (error) {
      const e = new ApplicationError({ name: 'AUTHENTICATION_ERROR', errorMessage: 'Authentication error occurred, could not load user', cause: error })
      console.error("application error", e);
    }
  }

  if (!user) {
    return (
      <div>
        Something went wrong
      </div>
    )
  }


  if (user.role == 'GUEST' || user.role == 'MEMBER') {
    return (
      <div>
        Unauthorized
      </div>
    )
  }

  const orderId = parseInt(params.orderId)

  const order = await Services.Order.getById(orderId)
  const menus: MenuWithItems[] = order?.menuOptions.map((menuOption) => {
    const menuWithItems = {
      items: menuOption.items as Meal[],
    }
    return menuWithItems
  }) as MenuWithItems[]

  const availableMealArtists = order?.shifts.filter((shift) => shift.request.status == 'APPROVED').map((shift) => shift.mealArtist)

  const possibleMeals: Meal[] = availableMealArtists?.map((mealArtist) => mealArtist.meals).flat() as Meal[]


  if (!order) {
    return (
      <div>
        No order found
      </div>
    )
  }

  const customer = await Services.Customer.getById(order.customerId)
  const event = order.event

  if (!customer || !event) {
    return (
      <div>
        No customer or event found
      </div>
    )
  }

  return (
    <MenuListView possibleMeals={possibleMeals} customer={customer} order={order} menus={menus} event={event} />
  )
}
