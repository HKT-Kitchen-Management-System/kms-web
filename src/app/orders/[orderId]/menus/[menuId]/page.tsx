import ApplicationError from "@/error";
import * as fakeData from '@/../types/fake-data';
import { Services } from "@/services";
import { auth } from "@clerk/nextjs";
import { Menu, User } from "@prisma/client";
import { MenuView } from "./MenuView";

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
  const menu: Menu = fakeData.fakeMenuComplete() as any


  if (!order) {
    return (
      <div>
        No order found
      </div>
    )
  }

  return (
    <MenuView menu={menu} />
  )
}

