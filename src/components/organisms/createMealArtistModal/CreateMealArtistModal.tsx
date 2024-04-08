'use client'
import { Prisma } from "@prisma/client";
import { useWindowSize } from "@uidotdev/usehooks";
import React from 'react';
import { MealArtistModal, MealArtistParams } from "../mealArtistModal";
export interface CreateMealArtistModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: MealArtistParams) => void
  loading: boolean
  meals: Prisma.MealGetPayload<{ include: { mealArtists: true } }>[]
}

export function CreateMealArtistModal(props: CreateMealArtistModalProps) {
  const ws = useWindowSize()

  if (!ws.width || !ws.height) return null
  return (
    <MealArtistModal
      title="Create Meal Artist"
      open={props.open}
      setOpen={props.setOpen}
      onSubmit={(params) => props.onSubmit(params)}
      loading={props.loading}
      meals={props.meals}
      submitable={}
    />
  )
}
