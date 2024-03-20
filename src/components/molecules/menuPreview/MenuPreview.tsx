'use client'
import { Text } from "@/components/atoms/text";
import { MenuWithItems } from "@/types";
import { Customer, Event, Order } from "@prisma/client";
import { Document, PDFViewer } from '@react-pdf/renderer';
import React, { useEffect } from 'react';
import { useStyles } from "./styles";
import { MenuPdf } from "@/components/atoms/menuPdf";

export interface MenuPreviewProps {
  order: Order
  event: Event
  customer: Customer
  menu: MenuWithItems
}
export function MenuPreview(props: MenuPreviewProps) {
  const $styles = useStyles()
  const [showPdf, setShowPdf] = React.useState<boolean>(false)
  useEffect(() => {
    setShowPdf(true)
  }, [])
  if (!showPdf) return null
  return (
    <div style={$styles.root}>
      <div style={$styles.title}>
        <Text text="Preview" variant="h3" color={'snow'} />
      </div>
      <div style={$styles.pdf}>
        <PDFViewer showToolbar={false} className="w-full h-full">
          <Document>
            <MenuPdf order={props.order} event={props.event} menu={props.menu} customer={props.customer} />
          </Document>
        </PDFViewer>
      </div>
    </div>
  )
}
