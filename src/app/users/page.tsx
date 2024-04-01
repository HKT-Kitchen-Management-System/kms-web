
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from "react";
import { auth } from "@clerk/nextjs";
import { User } from "@prisma/client";
import ApplicationError from "@/error";
import { Services } from "@/services";
import { UserTableView } from "./userTableView";
import { prisma } from '@/prisma';

export default async function Page() {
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
  return (
    <div>
      Something went wrong
    </div>
  )
}


if (user.role != "ADMINISTRATOR") {
  return (
    <div>
      Unauthorized
    </div>
  )
}

const users = await Services.User.getNormalUser()
if (!users) {
  return null
}


return (
    <div>
      <UserTableView users={users} />
    </div>
  )
}
