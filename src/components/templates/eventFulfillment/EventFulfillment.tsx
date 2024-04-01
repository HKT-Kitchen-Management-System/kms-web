'use client'
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import { OrderWithMenuOptionsAndShifts } from "@/types";
import React, { useEffect, useMemo } from 'react';
import { MealArtistTable } from "@/components/organisms/mealArtistTable";
import { Button } from "@/components/atoms/button";
import DateTimeInput from "@/components/atoms/datetimeinput/DateTimeInput";
import { useDate } from "@/hooks/useDate";
import dayjs from "dayjs";

export type EventParams = {
  start: Date
  end: Date
  notes: string
}


export type HandleSaveEvent = (params: EventParams) => void
export type HandleCreateEvent = (params: EventParams) => void

export interface EventFulfillmentProps {
  order: OrderWithMenuOptionsAndShifts
  handleSave: HandleSaveEvent
  handleCreateEvent: HandleCreateEvent
}

export function EventFulfillment(props: EventFulfillmentProps) {
  const [notes, setNotes] = React.useState<string>(props.order.notes ?? '')
  const start = useDate(props.order?.event?.start)
  const end = useDate(props.order?.event?.end ?? undefined)
  const mealArtists = useMemo(() => {
    return props.order?.shifts?.
      filter(shift => shift?.request.status === 'APPROVED')
      // TODO: Filter out the meal artists that are not attached to meals selected by the customer
      .map(shift => shift?.mealArtist)
  }, [props.order])

  const [changes, setChanges] = React.useState(false)

  useEffect(() => {
    if (props.order?.event?.start)
      start.set(dayjs(props.order?.event?.start))
    if (props.order?.event?.end)
      end.set(dayjs(props.order?.event?.end))
    if (props.order?.event?.notes)
      setNotes(props.order?.event?.notes)
  }, [props.order, end, start])

  useEffect(() => {
    const startChanged = start.date !== props.order.event?.start
    const endChanged = end.date !== props.order?.event?.end
    const notesChanged = notes !== props.order?.event?.notes
    console.log("event", props.order?.event)
    console.log('start', start.date, props.order?.event?.start)
    console.log('end', end.date, props.order?.event?.end)
    console.log('notes', notes, props.order?.event?.notes)

    if (startChanged || endChanged || notesChanged) {
      setChanges(true)
    }
    else {
      setChanges(false)
    }

  }, [start, end, notes, props.order.event])

  function handleRowClick() { }

  function handleButtonSave() {
    if (!start.date || !end.date) {
      return
    }
    if (props.order.event) {
      props.handleSave({
        start: start.date,
        end: end.date,
        notes
      })
    }
    else {
      props.handleCreateEvent({
        start: start.date,
        end: end.date,
        notes
      })
    }
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <div>
        <Text text={`Event Order Fulfillment for ORD_${props.order.id}`} variant="h5" />
      </div>
      <div className="flex gap-4">
        <DateTimeInput value={start.get} fullWidth label="Date From" onChange={start.handleChange} type="modal" />
        <DateTimeInput value={end.get} fullWidth label="Date To" onChange={end.handleChange} type="modal" />
      </div>
      <TextInput fullWidth label="Notes" value={notes} setValue={setNotes} variant="outlined" isValid={true} placeholder="Enter notes here" multiline rows={2} />
      <MealArtistTable users={mealArtists} onRowClicked={handleRowClick} />
      <div className="w-full flex justify-center items-center">
        {
          changes &&
          <div className="flex w-1/2 justify-center items-center">
            <Button fullWidth text="Save" onClick={handleButtonSave} />
          </div>
        }
      </div>
    </div>
  )
}
