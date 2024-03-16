import ApplicationError from "@/error";
import { Services } from "@/services";
import { auth } from "@clerk/nextjs";
import { User } from "@prisma/client";
import dynamic from "next/dynamic";
import { OrderView } from "./OrderView";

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
  const customer = await Services.Customer.getById(orderId)
  const event = await Services.Event.getById(orderId)

  if (!order || !customer || !event) {
    return (
      <div>
        No order found
      </div>
    )
  }

  return (
    <OrderView order={order} customer={customer} event={event} />
  )
}
