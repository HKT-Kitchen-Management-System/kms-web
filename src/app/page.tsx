import ApplicationError from "@/error";
import { Services } from "@/services";
import { auth } from "@clerk/nextjs";
import { User } from "@prisma/client";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";
import { redirect } from 'next/navigation'

export default async function Home() {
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
    redirect('/book')
  }
  if (user.role === "MEMBER") {
    redirect('/availability')
  }
  if (user.role === "ADMINISTRATOR") {
    redirect('/orders')
  }
  if (user.role === "MANAGER") {
    redirect('/orders')
  }
  redirect('/book')
}
