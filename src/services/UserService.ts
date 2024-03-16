"use server"
import { auth } from "@clerk/nextjs";
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
import { EmailAddress, PhoneNumber } from "@clerk/nextjs/server";
import { isValidPhoneNumber, parsePhoneNumber } from "libphonenumber-js";
import ApplicationError from "@/error";
const prisma = new PrismaClient();

export async function addUser(params: Types.UserCreateInputObject) {
  return await prisma.user.create({
    data: { ...params }
  });
}

export async function getUserById(clerkId: string) {
  return await prisma.user.findUnique({
    where: { clerkId }
  });
}


export async function getOrCreateOrUpdateUser() {
  const { userId, user: clerkUser } = auth()
  if (userId) {
    let user
    user = await getUserById(userId)
    const clerkUserTypeFromMetadata = clerkUser?.publicMetadata['UserType']
    let userType: Types.UserType = 'USER'
    if (clerkUserTypeFromMetadata == 'SYSTEM') {
      userType = 'SYSTEM'
    } else if (clerkUserTypeFromMetadata == 'MEAL_ARTIST') {
      userType = 'MEAL_ARTIST'
    }

    const clerkEmail: EmailAddress | undefined = clerkUser?.emailAddresses[0]
    const clerkPhone: PhoneNumber | undefined = clerkUser?.phoneNumbers[0]
    const clerkRoleFromMetadata = clerkUser?.publicMetadata['Role']
    let role: Types.Role = 'MEMBER'

    if (clerkRoleFromMetadata == 'ADMINISTRATOR') {
      role = 'ADMINISTRATOR'
    } else if (clerkRoleFromMetadata == 'MANAGER') {
      role = 'MANAGER'
    } else if (clerkRoleFromMetadata == 'GUEST') {
      role = 'GUEST'
    }


    let phone: string | undefined = undefined
    if (isValidPhoneNumber(`${clerkPhone?.phoneNumber}`)) {
      const parsedPhone = parsePhoneNumber(`${clerkPhone?.phoneNumber}`, 'AU')
      if (parsedPhone) {
        phone = parsedPhone.formatInternational()
      }
    }

    if (!user) {
      user = await addUser({
        clerkId: userId,
        firstName: clerkUser?.firstName,
        lastName: clerkUser?.lastName,
        type: userType,
        email: clerkEmail?.emailAddress,
        internationalPhone: phone,
        role,
      })
    }

    return user
  } else {
    throw new ApplicationError({ name: 'PARAM_ERROR', errorMessage: 'userId is required to get user from clerk' })
  }
}
