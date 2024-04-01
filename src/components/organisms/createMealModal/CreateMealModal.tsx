'use client'
import { PossibleMeals } from "@/types";
import { Prisma } from "@prisma/client";
import { useWindowSize } from "@uidotdev/usehooks";
import React from 'react';
import { MealModal } from "../mealModal";
export type CreateMealParams = {
  name: string;
  description: string;
  mealArtistIds: number[];
  picture?: string;
  quantity?: number
  origin?: string
}
export interface CreateMealModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: CreateMealParams) => void
  loading: boolean
  meals: PossibleMeals
  mealArtists: Prisma.UserGetPayload<{ include: { meals: true } }>[]
}
export function CreateMealModal(props: CreateMealModalProps) {
  const ws = useWindowSize()
  if (!ws.width || !ws.height) {
    console.log('waiting for window size')
    return null
  }
  return (
    <MealModal
      title="Create Meal"
      open={props.open}
      setOpen={props.setOpen}
      onSubmit={props.onSubmit}
      loading={props.loading}
      mealArtists={props.mealArtists}
    />
  )
}
