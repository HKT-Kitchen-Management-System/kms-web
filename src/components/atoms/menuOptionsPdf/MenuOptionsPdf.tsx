'use client'
import { MenuWithItems } from "@/types";
import { Customer, Event, Order } from "@prisma/client";
import { Document } from '@react-pdf/renderer';
import React, { useEffect, useMemo, useState } from 'react';
import { MenuPdf } from "../menuPdf";
import { useStyles } from "./styles";

export interface MenuOptionsPdfProps {
  order: Order
  event: Event | null
  customer?: Customer
  menus: MenuWithItems[]
}

export function MenuOptionsPdf(props: MenuOptionsPdfProps) {
  const $styles = useStyles()
  const [isClient, setIsClient] = useState<boolean>(false)
  const items = useMemo(() => {
    const items: any = []
    for (let i = 0; i < props.menus.length; i++) {
      if (items.find((item: any) => item.key === props.menus[i].id)) continue
      items.push(
        <MenuPdf
          menuItems={props.menus[i].items}
          key={props.menus[i].id}
          menu={props.menus[i]}
          order={props.order}
          event={props.event}
          customer={props.customer}
        />
      )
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
