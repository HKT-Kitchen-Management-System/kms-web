'use client'
import { Order, Event, Customer } from "@prisma/client";
import { Document } from '@react-pdf/renderer';
import { useStyles } from "./styles";
import { MenuWithItems } from "@/types";
import { MenuPdf } from "../menuPdf";

export interface QuotePdfProps {
  order: Order
  event: Event
  customer: Customer
  menus: MenuWithItems[]
}

export function QuotePdf(props: QuotePdfProps) {
  const $styles = useStyles()
  if (typeof window === 'undefined') return null
  console.log(props)
  return (
    <Document style={$styles.document}>
      {
        props.menus.map((menu) => <MenuPdf key={menu.id} menu={menu} order={props.order} event={props.event} customer={props.customer} />)
      }
    </Document>
  )
}
