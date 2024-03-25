'use client'
import { Order, Event, Customer } from "@prisma/client";
import { Document } from '@react-pdf/renderer';
import { useStyles } from "./styles";
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { MenuPdf } from "../menuPdf";
import { useEffect, useMemo, useState } from "react";
import React from 'react';

export interface QuotePdfProps {
  order: Order
  event: Event
  customer: Customer
  menus: OrderWithMenuOptionsAndShifts['menuOptions']

}

export function QuotePdf(props: QuotePdfProps) {
  const $styles = useStyles()
  const [isClient, setIsClient] = useState<boolean>(false)
  const items = useMemo(() => {
    const items: any = []
    for (let i = 0; i < props.menus.length; i++) {
      if (items.find((item: any) => item.key === props.menus[i].id)) continue
      items.push(<MenuPdf key={props.menus[i].id} menu={props.menus[i]} order={props.order} event={props.event} customer={props.customer} />)
    }
    return items
  }, [props.menus, props.customer, props.event, props.order])

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return null

  return (
    <Document style={$styles.document}>
      {
        items.map((item: any, index: number) => (
          <React.Fragment key={index}>
            {item}
          </React.Fragment>
        ))
      }
    </Document>
  )
}
