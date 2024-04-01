"use server"
import { CreateMealParams } from '@/components/organisms/createMealModal';
import { SubmitMealParams } from '@/components/organisms/editMealModal';
import { MealParams } from '@/components/organisms/mealModal';
import { prisma } from '@/prisma'

export async function addMeal(params: CreateMealParams) {
  return await prisma.meal.create({
    data: {
      description: params.description,
      name: params.name,
      quantity: params.quantity ?? 1,
      picture: `${params.picture}`,
      origin: `${params.origin}`,
    }
  });
}

export async function addMealArtistsToMeal(mealId: number, mealArtistIds: number[]) {
  return await prisma.meal.update({
    where: { id: mealId },
    data: {
      mealArtists: {
        connect: mealArtistIds.map(id => ({ id }))
      }
    }
  });
}

export async function getAll() {
  return await prisma.meal.findMany({ include: { mealArtists: true } });
}

export async function getById(id: number) {
  return await prisma.meal.findUnique({ where: { id }, include: { mealArtists: true } });
}

export async function updateMeal(params: MealParams, mealId: number | undefined) {
  if (!mealId) {
    throw new Error('No mealId provided');
  }

  const originalMeal = await getById(mealId);

  if (!originalMeal) {
    throw new Error('Meal not found');
  }

  // update meal data

  await prisma.meal.update({
    where: { id: mealId },
    data: {
      description: params.description,
      name: params.name,
      quantity: params.quantity,
      origin: params.origin,
      picture: params.picture
    }
  });


  //remove meal artists which are not in the new list

  await prisma.meal.update({
    where: { id: mealId },
    data: {
      mealArtists: {
        disconnect: originalMeal?.mealArtists.filter((mealArtist) => !params.mealArtistIds.includes(mealArtist.id)).map((mealArtist) => ({ id: mealArtist.id }))
      }
    }
  });

  // add new meal artists

  await prisma.meal.update({
    where: { id: mealId },
    data: {
      mealArtists: {
        connect: params.mealArtistIds.map(id => ({ id }))
      }
    }
  });
  return getById(mealId);
}
