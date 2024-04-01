'use client'
import { MenuWithItems } from "@/types";
import { Prisma } from "@prisma/client";
import { useWindowSize } from "@uidotdev/usehooks";
import React, { } from 'react';
import { MealModal, MealParams } from "../mealModal";
export type SubmitMealParams = {
  name: string;
  description: string;
  quantity: number;
  selectedMealArtistIds: number[];
  origin?: string
  picture?: string
  id: number
}
export interface EditMealModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: MealParams, id: number) => void
  loading: boolean
  meal: MenuWithItems['items']['0']
  mealArtists: Prisma.UserGetPayload<{ include: { meals: true } }>[]
}

export function EditMealModal(props: EditMealModalProps) {
  const ws = useWindowSize()

  if (!ws.width || !ws.height || !props.meal) return null
  return (
    <MealModal
      title="Edit Meal"
      open={props.open}
      setOpen={props.setOpen}
      mealArtists={props.mealArtists}
      onSubmit={(params) => props.onSubmit(params, props.meal.id)}
      loading={props.loading}
      name={props.meal.name}
      description={props.meal.description}
      origin={`${props.meal.origin}`}
      picture={props.meal.picture}
      quantity={props.meal.quantity}
      selectedMealArtistIds={props.meal.mealArtists && props.meal.mealArtists?.map((ma) => ma.id)}
    />
  )
}
