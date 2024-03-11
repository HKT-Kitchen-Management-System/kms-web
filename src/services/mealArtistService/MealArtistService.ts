import { z } from 'zod';
import ApplicationError from '@/error';
import { PrismaClient } from '@prisma/client';
import type * as Types from '@/types'
const CURRENT_FILE = 'src/services/mealArtistService/MealArtistService.ts';
const prisma = new PrismaClient();

export function getMealArtists() {
}

// addMeal
// addShift
// createMealArtist
// removeMeal
// removeShift
// updateMealArtist


/**
* @param data: Types.CreateMealArtistData
* @description Create a meal artist
* @throws ApplicationError
 **/
export async function createMealArtist(data: Types.MealArtistData) {
  const createMealArtistData: Types.UserCreateOneInput = {
    data: {
      ...data,
      role: 'MEMBER',
      type: 'MEAL_ARTIST',
    }
  }
  const result = await prisma.user.create(createMealArtistData);
  if (!result) {
    throw new ApplicationError({
      name: 'PRISMA_ERROR',
      errorMessage: 'Failed to create meal artist',
      userMessage: 'Failed to create meal artist',
      cause: createMealArtistData,
    });
  }
}

export async function removeMealArtist(id: number) {
  const idSchema = z.number();
  const idResult = idSchema.safeParse(id);
  if (!idResult.success) {
    throw new ApplicationError({
      name: 'PARAM_ERROR',
      errorMessage: 'Invalid meal artist id',
      userMessage: 'Invalid meal artist id',
      cause: idResult.error,
    });
  }

  const deleteOne: Types.UserDeleteOneInput = {
    where: {
      id,
    }
  }
  const result = await prisma.user.delete(deleteOne);
  if (!result) {
    throw new ApplicationError({
      name: 'PRISMA_ERROR',
      errorMessage: 'Failed to delete meal artist',
      userMessage: 'Failed to delete meal artist',
      cause: deleteOne,
    });
  }
  return result;
}

export async function updateMealArtist(id: number, data: Types.MealArtistData) {
  const idSchema = z.number();
  const idResult = idSchema.safeParse(id);
  if (!idResult.success) {
    throw new ApplicationError({
      name: 'PARAM_ERROR',
      errorMessage: 'Invalid meal artist id',
      userMessage: 'Invalid meal artist id',
      cause: idResult.error,
    });
  }
  const updateOne: Types.UserUpdateOneInput = {
    where: {
      id,
    },
    data
  }
  const result = await prisma.user.update(updateOne);
  if (!result) {
    throw new ApplicationError({
      name: 'PRISMA_ERROR',
      errorMessage: 'Failed to update meal artist',
      userMessage: 'Failed to update meal artist',
      cause: updateOne,
    });
  }
  return result;
}
