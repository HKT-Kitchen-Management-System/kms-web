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
  const $styles = useStyles(props, order.order)
  return (
    <div className="w-full flex flex-col gap-2">
      <Text text={`ORD${order.order.id}`} variant='h5' fontWeight={700} color='black' />
      <div className="w-full">
        <div className="pl-4">
          <Text disabled={Terminated(order.order) || Completed(order.order)} text={`Status`} variant='body1' color='black' />
        </div>
        <TT minMealArtistsRequired={order.order.minMealArtistsRequired} currentlyAvailableMealArtists={order.currentlyAvailableMealArtists.length} status={order.order.status} totalMealArtists={order.totalMealArtists}>
          <Chip disabled={Terminated(order.order) || Completed(order.order)} fullWidth left label={`${order.order.status}`} size="large" type={order.order.status == 'NEW' ? 'blue' : order.order.status == 'WAITING' ? 'gray' : order.order.status == 'COMPLETED' ? 'purple' : order.order.status == 'TERMINATED' ? 'red' : order.order.status == 'IN_PROGRESS' ? 'orange' : 'green'} />
        </TT>
      </div>
      <div className="flex w-full gap-8">
        <div className="w-full">
          <Field disabled={Terminated(order.order) || Completed(order.order)} label="Name" value={order.order.customer.name} size="large" left />
          <Field disabled={Terminated(order.order) || Completed(order.order)} label="Email" value={order.order.customer.email} size="large" left />
        </div>
        <div className="w-full">
          <Field disabled={Terminated(order.order) || Completed(order.order)} label="Created" value={order.order.customer.lastModified.toLocaleDateString()} size="large" left />
          <Field disabled={Terminated(order.order) || Completed(order.order)} label="Delivery Date" value={`${DateUtils.getDateTimeString(order.order.event?.start)}`} size="large" left />
        </div>
      </div>
      <Field disabled={Terminated(order.order) || Completed(order.order)} label="Quantity" value={`${order.order.numberOfPeople}`} size="large" left />
      <Field disabled={Terminated(order.order) || Completed(order.order)} label="Dietary Requirements" value={`${order.order.dietaryRequirements ?? 'Nil'}`} size="large" left />
      <Field disabled={Terminated(order.order) || Completed(order.order)} label="Message" value={`${order.order.message ?? 'Nil'}`} size="large" left />
      {order.order.status !== 'NEW' && <Field disabled={Terminated(order.order) || Completed(order.order)} label="HKT Notes" value={`${order.order.notes ?? 'Nil'}`} size="large" left />}

      <div style={$styles.buttonContainer}>
        <div style={$styles.acceptButton}>
          <Button fullWidth type="primary" text="Accept" onClick={() => order.onButtonPress('accept')} />
        </div>
        <div style={$styles.rejectButton}>
          <Button type="danger" fullWidth text="Terminate" onClick={() => order.onButtonPress('reject')} />
        </div>
        <div style={$styles.seeMealArtistsButton}>
          <Button type="tertiary" fullHeight iconRight="OpenInNew" fullWidth text="See Meal Artists Availabilities" onClick={() => order.onButtonPress('seeMealArtists')} />
        </div>
        <div style={$styles.seeMenuOptionsButton}>
          <ToolTip idNoSpaces="menuOptions" fullHeight disabled={!order.isDisabled('seeMenuOptions')} fullWidth text={[`At least 1 meal must`, 'be available to view menus']}>
            <Button disabled={order.isDisabled('seeMenuOptions')} type="tertiary" fullHeight iconRight="OpenInNew" fullWidth text="See Menu Options" onClick={() => order.onButtonPress('seeMenuOptions')} />
          </ToolTip>
        </div>
        <div style={$styles.addEventButton}>
          <Button type="tertiary" fullHeight iconRight="OpenInNew" fullWidth text="Add Event Order Fulfilment" onClick={() => order.onButtonPress('addEvent')} />
        </div>
        <div style={$styles.completeOrderButton}>
          <ToolTip idNoSpaces="completeOrderButton" fullHeight disabled={!order.isDisabled('completeOrder')} fullWidth text={[`You must first select a menu to`, 'finalise the order with']}>
            <Button fullWidth type="tertiary" disabled={order.isDisabled('completeOrder')} iconRight="OpenInNew" text="Complete Order" onClick={() => order.onButtonPress('completeOrder')} />
          </ToolTip>
        </div>
        <div style={$styles.terminateOrderButton}>
          <Button type="danger" fullWidth fullHeight text="Terminate Order" onClick={() => order.onButtonPress('terminateOrder')} />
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
