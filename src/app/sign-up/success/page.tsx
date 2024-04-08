import React from "react";
import { Text } from "@/components/atoms/text";
import { auth } from "@clerk/nextjs";
import { User } from "@prisma/client";
import { Services } from "@/services";

export default async function Page() {
  const { userId } = auth()
  let user: User | null = null
  if (userId) {
    try {
      user = await Services.User.getOrCreateOrUpdateUser()
    } catch (error) {
      console.error("application error", error);
    }
  }

  if (!user) {
    return <Content text1="Something went wrong" text2="Please try again" />
  }


  return <Content text1="Sign Up Successful" text2="We will get back to you once you account has been reviewed" />
}

function Content({ text1, text2 }: { text1: string, text2: string }) {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="w-1/2 bg-white p-8 rounded-2xl">
        <Text variant="h1" text={text1} />
        <Text variant="h4" text={text2} />
      </div>
    </div>
  )
}
