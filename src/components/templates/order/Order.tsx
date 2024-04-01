'use client'
import { Button } from "@/components/atoms/button";
import { Chip } from "@/components/atoms/chip";
import { Field } from "@/components/atoms/field";
import { Text } from "@/components/atoms/text";
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { DateUtils } from "@/utils";
import React from 'react';
import { useOrder } from "./useOrder";
import { ToolTip } from "@/components/molecules/toolTip";
import { useStyles } from "./styles";
import { Completed, Terminated } from "@/utils/order";
export interface OrderProps {
  order: OrderWithMenuOptionsAndShifts
  onOpenMenuOptions: () => void
}

export function Order(props: OrderProps) {
  const order = useOrder(props)
  const $styles = useStyles(props)
  return (
    <div className="w-full flex flex-col gap-2">
      <Text text={`ORD${props.order.id}`} variant='h5' fontWeight={700} color='black' />
      <div className="w-full">
        <div className="pl-4">
          <Text disabled={Terminated(props.order) || Completed(props.order)} text={`Status`} variant='body1' color='black' />
        </div>
        <TT minMealArtistsRequired={props.order.minMealArtistsRequired} currentlyAvailableMealArtists={order.currentlyAvailableMealArtists.length} status={props.order.status} totalMealArtists={order.totalMealArtists}>
          <Chip disabled={Terminated(props.order) || Completed(props.order)} fullWidth left label={`${props.order.status}`} size="large" type={props.order.status == 'NEW' ? 'blue' : props.order.status == 'WAITING' ? 'gray' : props.order.status == 'COMPLETED' ? 'purple' : props.order.status == 'TERMINATED' ? 'red' : props.order.status == 'IN_PROGRESS' ? 'orange' : 'green'} />
        </TT>
      </div>
      <div className="flex w-full gap-8">
        <div className="w-full">
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Name" value={props.order.customer.name} size="large" left />
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Email" value={props.order.customer.email} size="large" left />
        </div>
        <div className="w-full">
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Created" value={props.order.customer.lastModified.toLocaleDateString()} size="large" left />
          <Field disabled={Terminated(props.order) || Completed(props.order)} label="Delivery Date" value={`${DateUtils.getDateTimeString(props.order.event?.start)}`} size="large" left />
        </div>
      </div>
      <Field disabled={Terminated(props.order) || Completed(props.order)} label="Quantity" value={`${props.order.numberOfPeople}`} size="large" left />
      <Field disabled={Terminated(props.order) || Completed(props.order)} label="Dietary Requirements" value={`${props.order.dietaryRequirements ?? 'Nil'}`} size="large" left />
      <Field disabled={Terminated(props.order) || Completed(props.order)} label="Message" value={`${props.order.message ?? 'Nil'}`} size="large" left />
      {props.order.status !== 'NEW' && <Field disabled={Terminated(props.order) || Completed(props.order)} label="HKT Notes" value={`${props.order.notes ?? 'Nil'}`} size="large" left />}

      <div style={$styles.buttonContainer}>
        <div style={$styles.acceptButton}>
          <Button fullWidth type="primary" text="Accept" onClick={order.onButtonPress('accept')} />
        </div>
        <div style={$styles.rejectButton}>
          <Button type="danger" fullWidth text="Cancel" onClick={order.onButtonPress('reject')} />
        </div>
        <div style={$styles.seeMealArtistsButton}>
          <Button type="tertiary" fullHeight iconRight="OpenInNew" fullWidth text="See Meal Artists Availabilities" onClick={order.onButtonPress('seeMealArtists')} />
        </div>
        <div style={$styles.seeMenuOptionsButton}>
          <ToolTip idNoSpaces="menuOptions" fullHeight disabled={!order.isDisabled('seeMenuOptions')} fullWidth text={[`At least 1 meal must`, 'be available to view menus']}>
            <Button disabled={order.isDisabled('seeMenuOptions')} type="tertiary" fullHeight iconRight="OpenInNew" fullWidth text="See Menu Options" onClick={order.onButtonPress('seeMenuOptions')} />
          </ToolTip>
        </div>
        <div style={$styles.addEventButton}>
          <Button type="tertiary" fullHeight iconRight="OpenInNew" fullWidth text="Add Event Order Fulfilment" onClick={order.onButtonPress('addEvent')} />
        </div>
        <div style={$styles.completeOrderButton}>
          <ToolTip idNoSpaces="completeOrderButton" fullHeight disabled={!order.isDisabled('completeOrder')} fullWidth text={[`You must first select a menu to`, 'finalise the order with']}>
            <Button fullWidth type="tertiary" disabled={order.isDisabled('completeOrder')} iconRight="OpenInNew" text="Complete Order" onClick={order.onButtonPress('completeOrder')} />
          </ToolTip>
        </div>
        <div style={$styles.terminateOrderButton}>
          <Button type="danger" fullWidth fullHeight text="Terminate Order" onClick={order.onButtonPress('terminateOrder')} />
        </div>
      </div>
    </div>
  )
}

function TT(props: { children: React.ReactNode, minMealArtistsRequired: number, currentlyAvailableMealArtists: number, status: string, totalMealArtists: number }) {
  if (props.status === 'WAITING') {
    return <WaitingToolTip {...props} />
  }
  if (props.status === 'IN_PROGRESS') {
    return <InProgressToolTip {...props} />
  }

  if (props.status === 'READY') {
    return <ReadyToolTip {...props} />
  }
  return <>{props.children}</>
}

function WaitingToolTip(props: { children: React.ReactNode, minMealArtistsRequired: number, currentlyAvailableMealArtists: number, status: string }) {
  return (
    <ToolTip idNoSpaces="status" disabled={props.status !== 'WAITING'} fullWidth text={[`This order is waiting because ${props.minMealArtistsRequired} `, 'meal artists are needed.', `Current Available: ${props.currentlyAvailableMealArtists}`]}>
      {props.children}
    </ToolTip>
  )
}

function InProgressToolTip(props: { children: React.ReactNode, minMealArtistsRequired: number, currentlyAvailableMealArtists: number, status: string }) {
  return (
    <ToolTip idNoSpaces="status" disabled={props.status !== 'IN_PROGRESS'} fullWidth text={[`message go here`, 'and here', `and maybe here`]}>
      {props.children}
    </ToolTip>
  )
}

function ReadyToolTip(props: { children: React.ReactNode, minMealArtistsRequired: number, currentlyAvailableMealArtists: number, status: string, totalMealArtists: number }) {
  return (
    <ToolTip idNoSpaces="status" disabled={props.status !== 'READY'} fullWidth text={[`${props.currentlyAvailableMealArtists} out of ${props.totalMealArtists} meal`, 'artists are ready', `to prepare the order`]}>
      {props.children}
    </ToolTip>
  )
}
