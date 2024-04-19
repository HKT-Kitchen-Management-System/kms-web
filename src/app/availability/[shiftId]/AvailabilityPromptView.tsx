'use client'
import { AvailabilityPrompt } from '@/components/molecules/availabilityPrompt'
import { Services } from '@/services'
import { OrderWithMenuOptionsAndShifts } from '@/types'
import { Prisma } from '@prisma/client'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
export interface AvailabilityPromptProps {
  shift: Prisma.ShiftGetPayload<{ include: { event: true } }>
  order: OrderWithMenuOptionsAndShifts
}
export function AvailabilityPromptView(props: AvailabilityPromptProps) {
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()
  useEffect(() => { setIsClient(true) }, [])
  if (!isClient) return null
  function handleOnSubmit(accept: boolean) {
    (async () => {
      await Services.Request.updateRequestStatus(props.shift.requestId, accept ? 'APPROVED' : 'REJECTED', props.order.id)
      router.push('/availability')
    })()
  }
  return (
    <div className='w-full h-full'>
      <div className='w-full h-3/4'>
        <AvailabilityPrompt order={props.order} shift={props.shift} onSubmit={handleOnSubmit} />
      </div>
    </div>
  )
}
