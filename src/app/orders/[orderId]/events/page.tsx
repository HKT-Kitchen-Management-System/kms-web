import { Services } from "@/services";
import { EventsView } from "./EventsView";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";

export default async function Page({ params }: { params: { orderId: string } }) {
  const { authorized, authenticated, user } = await handlePage('orders')
  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }

  const orderId = parseInt(params.orderId)

  const order = await Services.Order.getById(orderId)

  if (!order) {
    return (
      <div>
        Order not found
      </div>
    )
  }
  return (
    <EventsView order={order} />
  )
}
