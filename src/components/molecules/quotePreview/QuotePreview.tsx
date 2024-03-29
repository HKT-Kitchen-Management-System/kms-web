'use client'
import { QuotePdf } from "@/components/atoms/quotePdf";
import { Text } from "@/components/atoms/text";
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { Customer, Event, Order } from "@prisma/client";
import { PDFViewer } from '@react-pdf/renderer';
import React, { useEffect } from 'react';
import { useStyles } from "./styles";

export interface QuotePreviewProps {
  order: Order
  event: Event
  customer: Customer
  menus: OrderWithMenuOptionsAndShifts['menuOptions']
}
export function QuotePreview(props: QuotePreviewProps) {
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
          <QuotePdf
            order={props.order}
            event={props.event}
            menus={props.menus as any}
            customer={props.customer}
          />
        </PDFViewer>
      </div>
    </div>
  )
}
