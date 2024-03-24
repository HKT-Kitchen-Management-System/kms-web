import ApplicationError from "@/error";
import { Services } from "@/services";
import { PossibleMeals } from "@/types";
import { auth } from "@clerk/nextjs";
import { User } from "@prisma/client";
import { MenuListView } from "./MenuListView";

export default async function Page({ params }: { params: { orderId: string } }) {
  const { userId } = auth()
  let user: User | null = null
  if (userId) {
    try {
      user = await Services.User.getOrCreateOrUpdateUser()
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
  const menus = order?.menuOptions ?? []
  const availableMealArtists = order?.shifts.filter((shift) => shift.request.status == 'APPROVED').map((shift) => shift.mealArtist)
  const possibleMenusRes = await Services.Menu.getPossibleMenus(availableMealArtists?.map(m => m.id) ?? [])
  const possibleMenus = possibleMenusRes.filter((menu) => menus.find((m) => m.id === menu.id) == null)
  const possibleMeals: PossibleMeals = []
  if (availableMealArtists) {
    for (let mealArtist of availableMealArtists) {
      for (let meal of mealArtist.meals) {
        possibleMeals.push(meal)
      }
    }
  }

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
    <MenuListView
      possibleMenus={possibleMenus}
      possibleMeals={possibleMeals}
      customer={customer}
      order={order}
      selectedMenus={menus}
      event={event}
    />
  )
}
