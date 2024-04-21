'use client'
import * as React from 'react';
import { Button } from "@/components/atoms/button";
import { Text } from "@/components/atoms/text";
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { DateUtils } from "@/utils";
import { ToolTip } from "@/components/molecules/toolTip";
import { useStyles } from "./styles";
import { Completed, Terminated, substatusMap } from "@/utils/order";
import { OrderStatusCell } from "@/components/molecules/orderStatusCell";
import TextInput from "@/components/atoms/textinput/TextInput";
import DateTimeInput from "@/components/atoms/datetimeinput/DateTimeInput";
import { Dayjs } from "dayjs";
import { SubStatus } from "@prisma/client";
import SelectInput from "@/components/atoms/selectinput/SelectInput";
interface State<T> {
  value: T
  setValue: (value: T) => void
  isValid: () => boolean
}


export interface OrderProps {
  selectedSubstatus: State<SubStatus>
  substatusOptions: SubStatus[]
  order: OrderWithMenuOptionsAndShifts
  onOpenMenuOptions: () => void
  currentlyAvailableMealArtists: OrderWithMenuOptionsAndShifts['shifts']
  availabeMeals: OrderWithMenuOptionsAndShifts['menuOptions']
  isDisabled: (button: 'seeMealArtists' | 'seeMenuOptions' | 'addEvent' | 'completeOrder' | 'terminateOrder' | 'startOrder') => boolean
  totalMealArtists: number
  onButtonPress: (button: 'accept' | 'reject' | 'seeMealArtists' | 'startOrder' | 'seeMenuOptions' | 'addEvent' | 'completeOrder' | 'terminateOrder') => void
  customerName: State<string>
  customerEmail: State<string>
  eventName: State<string>
  quantity: State<number>
  deliveryLocation: State<string>
  mealType: State<string>
  quisinePreference: State<string>
  dietaryRequirements: State<string>
  message: State<string>
  hktNotes: State<string>
  deliveryDate: State<Dayjs | null>
  showSave: boolean
  canSave: boolean
  handleSave: () => void
}


export function Order(props: OrderProps) {
  const [isClient, setIsClient] = React.useState(false)
  const $styles = useStyles(props, props.order)

  React.useEffect(() => { setIsClient(true) }, [])
  console.log(DateUtils.getDateTimeString(props.order.createdAt ?? props.order.lastModified))
  if (!isClient) return null
  return (
    <div className="w-full flex flex-col gap-4">
      <div className="w-full flex justify-between">
        <Text text={`ORD${props.order.id}`} variant='h5' fontWeight={700} color='black' />
        {props.showSave && <Button disabled={!props.canSave} text="Save" onClick={props.handleSave} />}
      </div>
      <div className="flex w-full gap-8 h-full">
        <div className="w-full flex flex-col gap-4 justify-between">
          <div className="">
            <div className="pl-3">
              <Text disabled={Terminated(props.order) || Completed(props.order)} text={`Status`} variant='body3' color='black' />
            </div>
            <OrderStatusCell left row={props.order} rowIndex={0} column={0} id={props.order.id} />
          </div>
          <TextInput disabled={Terminated(props.order) || Completed(props.order)} isValid={props.customerName.isValid()} fullWidth label="Name" value={props.customerName.value} variant="outlined" setValue={(v: string) => props.customerName.setValue(v)} />
          <TextInput disabled={Terminated(props.order) || Completed(props.order)} isValid={props.customerEmail.isValid()} fullWidth label="Email" value={props.customerEmail.value} variant="outlined" setValue={(v: string) => props.customerEmail.setValue(v)} />
          <TextInput disabled={Terminated(props.order) || Completed(props.order)} isValid={props.eventName.isValid()} fullWidth label="Event Name/Type" value={props.eventName.value} variant="outlined" setValue={(v: string) => props.eventName.setValue(v)} />
          <TextInput disabled={Terminated(props.order) || Completed(props.order)} isValid={props.quantity.isValid()} fullWidth label="Estimated Quantity" value={`${props.quantity.value}`} variant="outlined" type="number" setValue={(v: string) => props.quantity.setValue(parseInt(v))} />
        </div>
        <div className="w-full justify-between flex flex-col gap-4">
          <SelectInput
            options={props.substatusOptions.map((substatus) => ({ label: substatusMap[substatus], value: substatus }))}
            value={props.selectedSubstatus.value}
            setValue={(v) => props.selectedSubstatus.setValue(v as any)}
            fullWidth={true}
            name='name'
          />
          <TextInput isValid={true} disabled fullWidth label="Created" value={DateUtils.getDateTimeString(props.order.createdAt)} variant="outlined" setValue={() => { }} type="text" />
          <DateTimeInput value={props.deliveryDate.value ?? new Dayjs()} fullWidth label="Delivery Date" onChange={props.deliveryDate.setValue} type="modal" />
          <TextInput disabled={Terminated(props.order) || Completed(props.order)} isValid={props.quisinePreference.isValid()} fullWidth label="Cuisine Preference" value={props.quisinePreference.value} variant="outlined" setValue={(v: string) => props.quisinePreference.setValue(v)} />
          <TextInput disabled={Terminated(props.order) || Completed(props.order)} isValid={props.mealType.isValid()} fullWidth label="Meal Type" value={props.mealType.value} variant="outlined" setValue={(v: string) => props.mealType.setValue(v)} />
        </div>
      </div>
      <TextInput disabled={Terminated(props.order) || Completed(props.order)} isValid={props.deliveryLocation.isValid()} fullWidth label="Delivery Location" value={props.deliveryLocation.value} variant="outlined" setValue={(v: string) => props.deliveryLocation.setValue(v)} />
      <TextInput disabled={Terminated(props.order) || Completed(props.order)} isValid={props.dietaryRequirements.isValid()} fullWidth label="Dietary Requirements" value={props.dietaryRequirements.value} variant="outlined" setValue={(v: string) => props.dietaryRequirements.setValue(v)} />
      <TextInput disabled={Terminated(props.order) || Completed(props.order)} isValid={props.message.isValid()} fullWidth label="Message" value={props.message.value} variant="outlined" setValue={(v: string) => props.message.setValue(v)} />
      {
        props.order.status !== 'NEW' &&
        <TextInput disabled={Terminated(props.order) || Completed(props.order)} isValid={props.hktNotes.isValid()} fullWidth label="HKT Notes" value={props.hktNotes.value} variant="outlined" setValue={(v: string) => props.hktNotes.setValue(v)} />
      }

      <div style={$styles.buttonContainer}>
        <div style={$styles.acceptButton}>
          <Button fullWidth type="primary" text="Accept" onClick={() => props.onButtonPress('accept')} />
        </div>
        <div style={$styles.rejectButton}>
          <Button type="danger" fullWidth text="Terminate" onClick={() => props.onButtonPress('reject')} />
        </div>
        <div style={$styles.seeMealArtistsButton}>
          <Button type="tertiary" fullHeight iconRight="OpenInNew" fullWidth text="See Meal Artists Availabilities" onClick={() => props.onButtonPress('seeMealArtists')} />
        </div>
        <div style={$styles.seeMenuOptionsButton}>
          <ToolTip idNoSpaces="menuOptions" fullHeight disabled={!props.isDisabled('seeMenuOptions')} fullWidth text={[`At least 1 meal must`, 'be available to view menus']}>
            <Button disabled={props.isDisabled('seeMenuOptions')} type="tertiary" fullHeight iconRight="OpenInNew" fullWidth text="See Menu Options" onClick={() => props.onButtonPress('seeMenuOptions')} />
          </ToolTip>
        </div>
        <div style={$styles.addEventButton}>
          <Button type="tertiary" fullHeight iconRight="OpenInNew" fullWidth text="Add Event Order Fulfilment" onClick={() => props.onButtonPress('addEvent')} />
        </div>
        <div style={$styles.completeOrderButton}>
          <ToolTip idNoSpaces="completeOrderButton" fullHeight disabled={!props.isDisabled('completeOrder')} fullWidth text={[`You must first select a menu on behalf`, ' of the customer to finalise start the order']}>
            <Button fullWidth type="tertiary" disabled={props.isDisabled('completeOrder')} iconRight="OpenInNew" text="Complete Order" onClick={() => props.onButtonPress('completeOrder')} />
          </ToolTip>
        </div>
        <div style={$styles.startOrderButton}>
          <ToolTip idNoSpaces="startOrderButton" fullHeight disabled={!props.isDisabled('startOrder')} fullWidth text={[`You must first select a menu on behalf`, ' of the customer to finalise start the order']}>
            <Button fullWidth type="tertiary" disabled={props.isDisabled('startOrder')} text="Start Order" onClick={() => props.onButtonPress('startOrder')} />
          </ToolTip>
        </div>
        <div style={$styles.terminateOrderButton}>
          <Button type="danger" fullWidth fullHeight text="Terminate Order" onClick={() => props.onButtonPress('terminateOrder')} />
        </div>
      </div>
    </div>
  )
}
