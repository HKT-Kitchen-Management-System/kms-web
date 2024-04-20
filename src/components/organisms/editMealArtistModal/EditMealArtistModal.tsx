'use client'
import { Prisma } from "@prisma/client";
import { useWindowSize } from "@uidotdev/usehooks";
import React from 'react';
import { MealArtistModal, MealArtistParams } from "../mealArtistModal";
export interface EditMealArtistModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: MealArtistParams, id: number) => void
  loading: boolean
  meals: Prisma.MealGetPayload<{ include: { mealArtists: true } }>[]
  mealArtist: Prisma.UserGetPayload<{ include: { meals: true } }>
}

export function EditMealArtistModal(props: EditMealArtistModalProps) {
  const ws = useWindowSize()

  if (!ws.width || !ws.height) return null
  return (
    <MealArtistModal
      title="Edit Meal Artist"
      open={props.open}
      setOpen={props.setOpen}
      onSubmit={(params) => props.onSubmit(params, props.mealArtist.id)}
      loading={props.loading}
      picture={`${props.mealArtist.picture}`}
      selectedMealIds={props.meals.filter(m => m.mealArtists.map(ma => ma.id).includes(props.mealArtist.id)).map((ma: any) => ma.id)}
      firstName={`${props.mealArtist.firstName}`}
      lastName={`${props.mealArtist.lastName}`}
      specialty={`${props.mealArtist.specialty}`}
      meals={props.meals}
      email={`${props.mealArtist.email}`}
      phone={`${props.mealArtist.internationalPhone}`}
    />
  )
}
