import { Services } from "@/services";
import { PossibleMeals } from "@/types";
import { MenuListView } from "./MenuListView";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";

export default async function Page({ params }: { params: { orderId: string } }) {
  const { authorized, authenticated, user } = await handlePage('orders')
  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }

  const orderId = parseInt(params.orderId)

  const order = await Services.Order.getById(orderId)
  const menus = order?.menuOptions ?? []
  const availableMealArtists = order?.shifts.filter((shift) => shift.request.status == 'APPROVED').map((shift) => shift.mealArtist)
  const possibleMenusRes = await Services.Menu.getPossibleMenus(availableMealArtists?.map(m => m.id) ?? [])
  const possibleMenus = possibleMenusRes.filter((menu) => menus.find((m) => m.id === menu.id) == null)
  const possibleMeals: Map<number, PossibleMeals> = new Map();
  if (availableMealArtists) {
    for (let mealArtist of availableMealArtists) {
      for (let meal of mealArtist.meals) {
        possibleMeals.set(meal.id, meal)
      }
    }
  }
  
  const mealsArray: PossibleMeals[] = Array.from(possibleMeals.values());
  console.log("Possible Meals", mealsArray)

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
      possibleMeals={mealsArray}
      customer={customer}
      order={order}
      selectedMenus={menus}
      event={event}
    />
  )
}
