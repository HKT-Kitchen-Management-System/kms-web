import ApplicationError from "@/error";
import { Services } from "@/services";
import { auth } from "@clerk/nextjs";
import { User } from "@prisma/client";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";
import { redirect } from 'next/navigation'

export default async function Home() {
  const { authorized, authenticated, user } = await handlePage('users')
  if (!authorized || !authenticated) {
    redirect('/book')
  }
  
  redirect('/home')
}
