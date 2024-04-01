'use client'
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import { OrderWithMenuOptionsAndShifts } from "@/types";
import React, { useMemo } from 'react';
import { DateUtils } from "@/utils";
import { MealArtistTable } from "@/components/organisms/mealArtistTable";

export interface EventFulfillmentProps {
  order: OrderWithMenuOptionsAndShifts
}

export function EventFulfillment(props: EventFulfillmentProps) {
  const [start, setStart] = React.useState<string>(DateUtils.getDateTimeString(props.order?.event?.start) ?? '')
  const [end, setEnd] = React.useState<string>(DateUtils.getDateTimeString(props.order?.event?.end) ?? '')
  const [notes, setNotes] = React.useState<string>(props.order.notes ?? '')

  const mealArtists = useMemo(() => {
    return props.order?.shifts?.
      filter(shift => shift?.request.status === 'APPROVED')
      // TODO: Filter out the meal artists that are not attached to meals selected by the customer
      .map(shift => shift?.mealArtist)
  }, [props.order])

  function handleRowClick() { }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Text text={`Event Order Fulfillment for ORD_${props.order.id}`} variant="h5" />
      </div>
      <div className="flex gap-4">
        <TextInput fullWidth label="Date From" value={start} setValue={setStart} variant="outlined" isValid={true} placeholder="Enter start date" />
        <TextInput fullWidth label="Date To" value={end} setValue={setEnd} variant="outlined" isValid={true} placeholder="Enter end date" />
      </div>
      <TextInput fullWidth label="Notes" value={notes} setValue={setNotes} variant="outlined" isValid={true} placeholder="Enter notes here" multiline rows={2} />
      <MealArtistTable users={mealArtists} onRowClicked={handleRowClick} />
    </div>
  )
}
