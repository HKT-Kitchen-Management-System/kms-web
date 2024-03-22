import ApplicationError from "@/error";
import * as fakeData from '@/../types/fake-data';
import { Services } from "@/services";
import { auth } from "@clerk/nextjs";
import { Menu, User } from "@prisma/client";
import { MenuView } from "./MenuView";
import { MenuWithItems, PossibleMeals } from "@/types";
import { MealListView } from "./MealListView";

export default async function Page({ params }: { params: { orderId: string, menuId: string } }) {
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
  const menu: MenuWithItems | null = await Services.Menu.getById(parseInt(params.menuId))
  const availableMealArtists = order?.shifts.filter((shift) => shift.request.status == 'APPROVED').map((shift) => shift.mealArtist)
  const mealArtists = await Services.User.getMealArtists()
  const possibleMeals: PossibleMeals = []
  if (availableMealArtists) {
    for (let mealArtist of availableMealArtists) {
      for (let meal of mealArtist.meals) {
        possibleMeals.push(meal)
      }
    }
  }


  if (!order || !menu) {
    return (
      <div>
        No order or menu found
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
    <MealListView
      mealArtists={mealArtists ?? []}
      possibleMeals={possibleMeals}
      customer={customer}
      order={order}
      menu={menu}
      event={event}
    />
  )
}

