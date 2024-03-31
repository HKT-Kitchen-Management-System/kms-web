import { Playground } from "./Playground";

export default async function Page() {
  // const { userId } = auth()
  // let user: User | null = null
  // if (userId) {
  //   try {
  //     user = await Services.User.getOrCreateOrUpdateUser()
  //   } catch (error) {
  //     const e = new ApplicationError({ name: 'AUTHENTICATION_ERROR', errorMessage: 'Authentication error occurred, could not load user', cause: error })
  //     console.error("application error", e);
  //   }
  // }
  //
  // if (!user) {
  //   return (
  //     <div>
  //       Something went wrong
  //     </div>
  //   )
  // }
  //
  //
  // if (user.role != "ADMINISTRATOR") {
  //   return (
  //     <div>
  //       Unauthorized
  //     </div>
  //   )
  // }
  //
  //
  // await Services.Order.getOrders()

  return (
    <Playground />
  )
}

