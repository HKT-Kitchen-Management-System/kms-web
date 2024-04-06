"use client"
import { ToolTip } from "@/components/molecules/toolTip";
import React from 'react';


export function OrderStatusToolTip(props: { children: React.ReactNode, minMealArtistsRequired: number, currentlyAvailableMealArtists: number, status: string, totalMealArtists: number }) {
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
  