"use server"
import ApplicationError from "@/error";
import { prisma } from '@/prisma';
import { auth, clerkClient } from "@clerk/nextjs";
import { EmailAddress, PhoneNumber, currentUser, } from "@clerk/nextjs/server";
import { Prisma } from "@prisma/client";
import { isValidPhoneNumber, parsePhoneNumber } from "libphonenumber-js";
import { Services } from ".";

export async function addUser(params: Prisma.UserCreateInput) {
  return await prisma.user.create({
    data: { ...params }
  });
}

export async function getUsers() {
  return await prisma.user.findMany({
    where: {
      AND: [
        {
          clerkId: {
            not: { contains: ' ' }
          }
        },
        {
          clerkId: {
            startsWith: 'user_'
          }
        },
        {
          role: {
            not: 'GUEST'
          }
        },
        {
          active: true
        }
      ]
    }
  });
}

export async function getDisabledUsers() {
  return await prisma.user.findMany({
    where: {
      AND: [
        {
          clerkId: {
            not: { contains: ' ' }
          }
        },
        {
          clerkId: {
            startsWith: 'user_'
          }
        },
        {
          role: {
            not: 'GUEST'
          }
        },
        {
          active: false
        }
      ]
    }
  });
}

export async function getMealArtists(): Promise<Prisma.UserGetPayload<{ include: { meals: true } }>[] | null> {
  return await prisma.user.findMany({
    where: {
      AND: [
        {
          type: 'MEAL_ARTIST',
        },
        {
          clerkId: {
            not: { contains: ' ' }
          }
        },
        {
          clerkId: {
            startsWith: 'user_'
          }
        },
        {
          active: true
        }
      ]
    },
    include: {
      meals: true
    }
  });
}

export async function generateMagicLink(mealArtist: Prisma.UserGetPayload<{}>, shiftId: number) {
  console.log("Generating magic link")
  console.log('clerkClient.signInTokens.createSignInToken', clerkClient.signInTokens.createSignInToken)
  const params = {
    userId: `${mealArtist.clerkId}`,
    expiresInSeconds: 2592000,
  }
  console.log('params', params)
  const token = await clerkClient.signInTokens.createSignInToken(params).catch((error) => {
    console.error('Error creating sign in token, It is likely that the clerk id doesnt match the id in clerk', error)
  })
  if (!token) {
    return null
  }
  const longUrl = `/verify?token=${token.token}&shiftId=${shiftId}`
  try {
    if (process.env.NEXT_PUBLIC_URL_SHORTENER_DISABLED) {
      console.log('URL_SHORTENER_DISABLED')
      return `${process.env.BASE_URL}${longUrl}`
    } else {
      console.log('URL_SHORTENER_ENABLED')
      let url
      url = await Services.URLShortener.shortenURL(longUrl)
      return `${process.env.BASE_URL}/u/${url}`
    }
  } catch (error) {
    console.log('URL_SHORTENER_ERROR', error)
    return `${process.env.BASE_URL}${longUrl}`
  }
}

export async function getMealArtistById(Id: number) {
  return await prisma.user.findUnique({
    where: {
      id: Id,
      AND: [
        {
          id: Id,
        },
        {
          type: 'MEAL_ARTIST',
        },
        {
          clerkId: {
            not: { contains: ' ' }
          }
        },
        {
          clerkId: {
            startsWith: 'user_'
          }
        },
        {
          active: true
        }
      ]
    },
    include: {
      meals: true
    }
  })
}

export async function disableUser(id: number) {
  return await prisma.user.update({
    where: { id: id },
    data: { active: false }
  });
}

export async function enableUser(id: number) {
  return await prisma.user.update({
    where: { id: id },
    data: { active: true }
  });
}

export async function deleteUser(id: number) {
  const user = await getUserById(id)
  if (!user) {
    console.log('User not found')
    return null
  }
  if (!user.clerkId) {
    console.log('User does not have a clerkId')
    return
  }

  console.log('Attempting to delete clerk user', user?.clerkId)
  await clerkClient.users.deleteUser(user?.clerkId).catch((error) => {
    console.error('Error deleting clerk user', user?.clerkId, error)
  })
  console.log('Deleted clerk user', user?.clerkId)
  await prisma.user.update({
    where: { id: id },
    data: {
      meals: {
        set: []
      },
    }
  })
  return await prisma.user.delete({
    where: { id: id }
  })
}

export async function getUnregisteredUsers(): Promise<Prisma.UserGetPayload<{}>[] | null> {
  return await prisma.user.findMany({
    where: {
      OR: [
        {
          clerkId: {
            equals: null,
          },
        },
        {
          clerkId: {
            not: {
              startsWith: 'user_',
            }
          },
        },
        {
          clerkId: {
            contains: ' '
          }
        },
        {
          role: 'GUEST'
        }
      ],
    },
  });
}

export async function getUserById(id: number) {
  return await prisma.user.findUnique({
    where: { id: id }
  });
}

export async function updateUser(params: Prisma.UserUpdateInput, userId: number | undefined) {
  return await prisma.user.update({
    where: { id: userId },
    data: { ...params }
  });
}

export async function updateMealsAttachedToUser(userId: number, mealIds: number[]) {
  console.log('mealIds', mealIds)
  return await prisma.user.update({
    where: { id: userId },
    data: {
      meals: {
        set: mealIds.map(id => ({ id }))
      }
    }
  });
}

export async function addMealsToUser(userId: number, mealIds: number[]) {
  return await prisma.user.update({
    where: { id: userId },
    data: {
      meals: {
        connect: mealIds.map(id => ({ id }))
      }
    }
  });
}

//TODO: Fix this
export async function createClerkUser(firstName: string, lastName: string, email: string, phone: string, role: string, userType: string) {
  const data = {
    firstName,
    lastName,
    // emailAddress: [email],
    // phoneNumber: [phone],
    // publicMetadata: {
    //   Role: role,
    //   UserType: userType
    // }
  }
  const user = await clerkClient.users.createUser(data);
  return user
}

export async function getCurrentUserType() {
  const { userId } = auth()
  if (userId) {
    const user = await getUserByClerkId(userId)
    if (user)
      return user?.type
  }
  return null
}

export async function currentUserIsMealArtist() {
  const { userId } = auth()
  if (userId) {
    const user = await getUserByClerkId(userId)
    if (user && user.type)
      return user.type === 'MEAL_ARTIST'
  }
  return false
}
export async function currentUserName() {
  const { userId } = auth()
  if (userId) {
    const user = await getUserByClerkId(userId)
    if (user)
      return `${user?.firstName} ${user?.lastName}`
  }
}

export async function getCurrentUserRole() {
  const { userId } = auth()
  if (userId) {
    const user = await getUserByClerkId(userId)
    if (user)
      return user?.role
  }
  return null
}

export async function getUserByClerkId(clerkId: string) {
  return await prisma.user.findUnique({
    where: { clerkId }
  });
}

export async function getOrCreateOrUpdateUser() {
  const { userId } = auth()
  if (userId) {
    const clerkUser: any = await currentUser()
    let user
    user = await getUserByClerkId(userId)
    const clerkUserTypeFromMetadata = clerkUser?.publicMetadata['UserType']
    let userType: Prisma.UserCreateInput['type'] = 'USER'
    if (clerkUserTypeFromMetadata == 'SYSTEM') {
      userType = 'SYSTEM'
    } else if (clerkUserTypeFromMetadata == 'MEAL_ARTIST') {
      userType = 'MEAL_ARTIST'
    }
    const clerkEmail: EmailAddress | undefined = clerkUser?.emailAddresses[0]
    const clerkPhone: PhoneNumber | undefined = clerkUser?.phoneNumbers[0]
    const clerkRoleFromMetadata = clerkUser?.publicMetadata['Role']
    let role: Prisma.UserCreateInput['role'] = 'GUEST'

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

export async function getCoordinators() {
  return await prisma.user.findMany({
    where: {
      AND: [
        {
          type: 'USER',
        },
        {
          OR: [
            {
              role: 'ADMINISTRATOR',
            },
            {
              role: 'MANAGER',
            },
          ]
        },
        {
          active: true
        }
      ]
    }
  });
}
