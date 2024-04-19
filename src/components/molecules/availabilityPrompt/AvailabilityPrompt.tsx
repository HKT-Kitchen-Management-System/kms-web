'use client'
import React from 'react';
import { Prisma } from '@prisma/client';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import { getFullDateTimeString } from '@/utils/date';

export interface AvailabilityPromptProps {
  shift: Prisma.ShiftGetPayload<{ include: { event: true } }>
  order: OrderWithMenuOptionsAndShifts
  onSubmit: (accept: boolean) => void
}

function noPeople(numberOfPeople: number) {
  if (numberOfPeople < 2) return true
  if (!numberOfPeople) return true
  return false
}

function prompt(mealType: string | null, numberOfPeople: number) {
  const numberOfPeopleString = noPeople(numberOfPeople) ? '' : ` for ${numberOfPeople} people`
  if (mealType === 'Breakfast') {
    return `Are you available to help prepare a breakfast for${numberOfPeopleString} on`
  }
  if (mealType === 'Lunch') {
    return `Are you available to help prepare a lunch for${numberOfPeopleString} on`
  }
  if (mealType === 'Dinner') {
    return `Are you available to help prepare a dinner for${numberOfPeopleString} on`
  }
  if (mealType === 'Morning Tea') {
    return `Are you available to help prepare a morning tea for${numberOfPeopleString} on`
  }
  if (mealType === 'Afternoon Tea') {
    return `Are you available to help prepare an afternoon tea for${numberOfPeopleString} on`
  }
  return `Are you available to help prepare a meal for${numberOfPeopleString} on`
}

export function AvailabilityPrompt(props: AvailabilityPromptProps) {
  return (
    <div className='w-full h-full flex justify-center items-center flex-col gap-8'>
      <div className='flex justify-center items-center flex-col'>
        <Text text={`${prompt(props.order.mealTimeCategory, props.order.numberOfPeople)}`} variant='h5' />
        <Text text={getFullDateTimeString(props.shift.event.start)} variant='h5' fontWeight={800} />
      </div>
      <div className='flex w-1/2 justify-evenly gap-4 items-center'>
        <Button type='primary' fullWidth onClick={() => { props.onSubmit(true) }} text='Yes' />
        <Button type='danger' fullWidth onClick={() => { props.onSubmit(false) }} text='No' />
      </div>
    </div>
  )
}
