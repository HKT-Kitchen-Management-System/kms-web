import { Services } from "@/services";
import { OrderListView } from "./OrderListView";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";

export default async function Page() {
  const { authorized, authenticated, user } = await handlePage('orders')
  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }


  const orders = await Services.Order.getOrders()

  return (
    <OrderListView orders={orders} />
  )
}
