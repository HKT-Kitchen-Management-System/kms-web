"use server"
import { SubmitMealParams } from '@/components/organisms/editMealModal';
import { prisma } from '@/prisma'

export async function addMeal(description: string, name: string, quantity: number, picture: string) {
  return await prisma.meal.create({
    data: {
      description,
      name,
      quantity,
      picture
    }
  });
}

export async function getAll() {
  return await prisma.meal.findMany({ include: { mealArtists: true } });
}

export async function getById(id: number) {
  return await prisma.meal.findUnique({ where: { id }, include: { mealArtists: true } });
}

export async function updateMeal(params: SubmitMealParams, mealId: number | undefined) {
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
    }
  });


  //remove meal artists which are not in the new list

  await prisma.meal.update({
    where: { id: mealId },
    data: {
      mealArtists: {
        disconnect: originalMeal?.mealArtists.filter((mealArtist) => !params.selectedMealArtistIds.includes(mealArtist.id)).map((mealArtist) => ({ id: mealArtist.id }))
      }
    }
  });

  // add new meal artists

  const newMealRes = await prisma.meal.update({
    where: { id: mealId },
    data: {
      mealArtists: {
        connect: params.selectedMealArtistIds.map(id => ({ id }))
      }
    }
  });
  return getById(mealId);
}
