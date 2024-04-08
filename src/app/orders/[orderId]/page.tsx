import { Services } from "@/services";
import { OrderView } from "./OrderView";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";

export default async function Page({ params }: { params: { orderId: string } }) {
  const { authorized, authenticated, user } = await handlePage('orders')
  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }

  const orderId = parseInt(params.orderId)

  const order = await Services.Order.getById(orderId)
  const customer = await Services.Customer.getById(orderId)
  const event = order?.event

  if (!order) {
    return (
      <div>
        No order found
      </div>
    )
  }

  if (!customer) {
    return (
      <div>
        No customer found
      </div>
    )
  }

  if (!event) {
    return (
      <div>
        No event found
      </div>
    )
  }

  return (
    <OrderView order={order} customer={customer} event={event} />
  )
}
