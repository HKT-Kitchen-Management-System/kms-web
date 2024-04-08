"use server"
import { auth } from "@clerk/nextjs";
import { Role, User } from "@prisma/client";
import { Services } from ".";
import ApplicationError from "@/error";

export type handlePageRespose = {
  user: User | null
  authenticated: boolean
  authorized: boolean
}

const pages = [
  'home',
  'mealArtists',
  'meals',
  'orders',
  'users',
  '/',
  'myOrders',
  'myMeals',
  'myAvailability',
  'book',
  'shift',
] as const

export type Page = typeof pages[number]

const RoleMap: Record<Role, Page[]> = {
  ADMINISTRATOR: ['home', 'mealArtists', 'meals', 'orders', 'users', '/', 'shift'],
  MANAGER: ['home', 'mealArtists', 'meals', 'orders', '/', 'shift'],
  MEMBER: ['home', 'mealArtists', 'meals', '/', 'shift', 'myAvailability', 'myOrders'],
  GUEST: ['/', 'book'],
}

const TypeMap: Record<User['type'], Page[]> = {
  MEAL_ARTIST: ['/', 'shift', 'book', 'myOrders', 'myMeals', 'myAvailability'],
  USER: ['home', 'mealArtists', 'meals', 'orders', '/', 'users'],
  SYSTEM: ['home', 'mealArtists', 'meals', '/', 'shift', 'users', 'orders', 'myOrders', 'myMeals', 'myAvailability', 'book'],
}
export async function handlePage(page: Page) {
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
  let authorized = false
  if (user) {
    authorized = RoleMap[user.role].includes(page) && TypeMap[user.type].includes(page)
  }

  return { user, authenticated: !!userId, authorized }
}
