'use client'
import { Button } from "@/components/atoms/button";
import { Field } from "@/components/atoms/field";
import { Text } from "@/components/atoms/text";
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { DateUtils, ValidationUtils } from "@/utils";
import { ToolTip } from "@/components/molecules/toolTip";
import { useStyles } from "./styles";
import { Completed, Terminated } from "@/utils/order";
import { OrderStatusCell } from "@/components/molecules/orderStatusCell";
import { OrderSubStatusDropDown } from "@/components/molecules/orderSubStatusDropDown"
const { isEmtpyStr } = ValidationUtils

export interface OrderProps {
  order: OrderWithMenuOptionsAndShifts
  onOpenMenuOptions: () => void
  currentlyAvailableMealArtists: OrderWithMenuOptionsAndShifts['shifts']
  availabeMeals: OrderWithMenuOptionsAndShifts['menuOptions']
  isDisabled: (button: 'seeMenuOptions' | 'completeOrder') => boolean
  totalMealArtists: number
  onButtonPress: (button: 'accept' | 'reject' | 'seeMealArtists' | 'seeMenuOptions' | 'addEvent' | 'completeOrder' | 'terminateOrder') => void
}


export function Order(props: OrderProps) {
  const $styles = useStyles(props, props.order)
  return (
    <div className="w-full flex flex-col gap-2">
      <Text text={`ORD${props.order.id}`} variant='h5' fontWeight={700} color='black' />
      <div className="w-full">
        <div className="pl-4">
          <Text disabled={Terminated(props.order) || Completed(props.order)} text={`Status`} variant='body1' color='black' />
        </div>
      </div>
      <div className="flex w-full gap-8">
        <div className="w-full">
          <OrderStatusCell left row={props.order} rowIndex={0} column={0} id={props.order.id} />
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Name" value={props.order.customer.name} size="large" left />
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Email" value={props.order.customer.email} size="large" left />
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Event Name/Type" value={`${props.order.eventDescription ?? 'Nil'}`} size="large" left />
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Estimated Quantity" value={`${props.order.numberOfPeople}`} size="large" left />
        </div>
        <div className="w-full">
          <OrderSubStatusDropDown left row={props.order} rowIndex={0} column={0} id={props.order.id} />
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Created" value={props.order.customer.lastModified.toLocaleDateString()} size="large" left />
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Delivery Date" value={`${DateUtils.getDateTimeString(props.order.event?.start)}`} size="large" left />
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Cuisine Preference" value={`${props.order.preferedCuisine ?? 'Nil'}`} size="large" left />
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Meal Time Category" value={!isEmtpyStr(props.order.mealTimeCategory ?? '') ? `${props.order.mealTimeCategory}` : 'Nil'} size="large" left />
        </div>
      </div>
      <Field disabled={Terminated(props.order) || Completed(props.order)} label="Delivery Location" value={`${props.order.location ?? 'Nil'}`} size="large" left />
      <Field disabled={Terminated(props.order) || Completed(props.order)} label="Dietary Requirements" value={isEmtpyStr(`${props.order.dietaryRequirements}`) ? 'Nil' : `${props.order.dietaryRequirements}`} size="large" left />
      <Field disabled={Terminated(props.order) || Completed(props.order)} label="Message" value={isEmtpyStr(`${props.order.message}`) ? 'Nil' : `${props.order.message}`} size="large" left />
      {props.order.status !== 'NEW' && <Field disabled={Terminated(props.order) || Completed(props.order)} label="HKT Notes" value={`${props.order.notes ?? 'Nil'}`} size="large" left />}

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
          <ToolTip idNoSpaces="completeOrderButton" fullHeight disabled={!props.isDisabled('completeOrder')} fullWidth text={[`You must first select a menu to`, 'finalise the order with']}>
            <Button fullWidth type="tertiary" disabled={props.isDisabled('completeOrder')} iconRight="OpenInNew" text="Complete Order" onClick={() => props.onButtonPress('completeOrder')} />
          </ToolTip>
        </div>
        <div style={$styles.terminateOrderButton}>
          <Button type="danger" fullWidth fullHeight text="Terminate Order" onClick={() => props.onButtonPress('terminateOrder')} />
        </div>
      </div>
    </div>
  )
}
