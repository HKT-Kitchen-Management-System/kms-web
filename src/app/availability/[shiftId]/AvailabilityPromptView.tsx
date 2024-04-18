'use client'
import { AvailabilityPrompt } from '@/components/molecules/availabilityPrompt'
import { Services } from '@/services'
import { onSetMealArtistAvailable } from '@/utils/order'
import { Prisma } from '@prisma/client'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
export interface AvailabilityPromptProps {
  shift: Prisma.ShiftGetPayload<{ include: { event: true } }>
}
export function AvailabilityPromptView(props: AvailabilityPromptProps) {
  const [isClient, setIsClient] = useState(false)
  const router = useRouter()
  useEffect(() => { setIsClient(true) }, [])
  if (!isClient) return null
  function handleOnSubmit(accept: boolean) {
    (async () => {
      await Services.Request.updateRequestStatus(props.shift.requestId, accept ? 'APPROVED' : 'REJECTED')
      if (accept) {
        await onSetMealArtistAvailable(props.shift.id, props.shift.orderId)
      }
      router.push('/availability')
    })()
  }
  return (
    <div className='w-full h-full'>
      <div className='w-full h-3/4'>
        <AvailabilityPrompt shift={props.shift} onSubmit={handleOnSubmit} />
      </div>
    </div>
  )
}
