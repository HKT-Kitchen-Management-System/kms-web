'use client'
import { MenuPdf } from "@/components/atoms/menuPdf";
import { Text } from "@/components/atoms/text";
import { MenuWithItems } from "@/types";
import { Customer, Event, Order } from "@prisma/client";
import { Document, PDFViewer } from '@react-pdf/renderer';
import React, { useEffect } from 'react';
import { useStyles } from "./styles";

export interface MenuPreviewProps {
  order: Order
  event: Event
  customer: Customer
  menu: MenuWithItems
  menuItems: MenuWithItems['items']
}

export function MenuPreview(props: MenuPreviewProps) {
  const $styles = useStyles()
  const [showPdf, setShowPdf] = React.useState<boolean>(false)
  const [menu, setMenu] = React.useState<MenuWithItems>(props.menu)
  useEffect(() => {
    console.log('Menu changed !!!!')
    setMenu(props.menu)
  }, [props.menu])

  useEffect(() => {
    setShowPdf(true)
  }, [])

  if (!showPdf) return null
  return (
    <div style={$styles.root}>
      <div style={$styles.title}>
        <Text text="Preview" variant="h5" color={'snow'} />
      </div>
      <div style={$styles.pdf}>
        <PDFViewer showToolbar={false} className="w-full h-full">
          <Document>
            <MenuPdf
              menuItems={props.menuItems}
              order={props.order}
              event={props.event}
              menu={menu}
              customer={props.customer}
            />
          </Document>
        </PDFViewer>
      </div>
    </div>
  )
}
