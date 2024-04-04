'use client'
import React from 'react';
import { Prisma } from '@prisma/client';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import { DateUtils } from '@/utils';

export interface AvailabilityPromptProps {
  shift: Prisma.ShiftGetPayload<{ include: { event: { include: { location: true } } } }>
  onSubmit: (accept: boolean) => void
}

export function AvailabilityPrompt(props: AvailabilityPromptProps) {
  return (
    <div className='w-full h-full flex justify-center items-center flex-col gap-8'>
      <div>
        <Text text='Are you available to work on:' variant='h5' />
        <Text text={DateUtils.getFullDateTimeString(props.shift.event.start)} variant='h5' fontWeight={800} />
      </div>
      <div className='flex w-1/2 justify-evenly gap-4 items-center'>
        <Button type='primary' fullWidth onClick={() => { props.onSubmit(true) }} text='Yes' />
        <Button type='danger' fullWidth onClick={() => { props.onSubmit(false) }} text='No' />
      </div>
    </div>
  )
}
