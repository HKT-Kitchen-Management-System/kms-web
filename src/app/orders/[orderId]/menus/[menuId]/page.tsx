import { Services } from "@/services";
import { MenuWithItems, PossibleMeals } from "@/types";
import { MealListView } from "./MealListView";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";

export default async function Page({ params }: { params: { orderId: string, menuId: string } }) {
  const { authorized, authenticated, user } = await handlePage('orders')
  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }

  const orderId = parseInt(params.orderId)

  const order = await Services.Order.getById(orderId)
  const menu: MenuWithItems | null = await Services.Menu.getById(parseInt(params.menuId))
  const availableMealArtists = order?.shifts.filter((shift) => shift.request.status == 'APPROVED').map((shift) => shift.mealArtist)
  const mealArtists = await Services.User.getMealArtists()
  console.log("mealArtists", mealArtists)
  const possibleMeals: Set<PossibleMeals> = new Set();
  if (availableMealArtists) {
    for (let mealArtist of availableMealArtists) {
      for (let meal of mealArtist.meals) {
        possibleMeals.add(meal)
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

