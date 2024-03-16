import ApplicationError from "@/error";
import { Services } from "@/services";
import { auth } from "@clerk/nextjs";
import { User } from "@prisma/client";
import { OrderListView } from "./OrderListView";
import { OrderListItemProps } from "@/components/molecules/orderListItem";

export default async function Page() {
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


  const orders = await Services.Order.getOrders()
  const orderListItems: Pick<OrderListItemProps, 'event' | 'customer' | 'order'>[] = []
  for (let i = 0; i < orders.length; i++) {
    const customer = await Services.Customer.getById(orders[i].customerId)
    const event = await Services.Event.getById(orders[i].eventId)
    if (!customer || !event) continue
    orderListItems.push({
      order: orders[i],
      customer,
      event,
    })
  }

  return (
    <OrderListView orders={orderListItems} />
  )
}
