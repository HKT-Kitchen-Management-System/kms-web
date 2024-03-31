'use client'
import { MenuWithItems } from "@/types";
import { pdf } from '@react-pdf/renderer';
import { Customer, Event, Order } from "@prisma/client";
import { Document } from '@react-pdf/renderer';
import React, { useEffect, useMemo, useState } from 'react';
import { MenuPdf } from "../menuPdf";
import { useStyles } from "./styles";
import { Services } from '@/services';
import { b64ToBlob, getMergedPdfUrl } from '@/utils/pdf';

export interface QuotePdfProps {
  order: Order
  event: Event
  customer: Customer
  menus: MenuWithItems[]
}

export function QuotePdf(props: QuotePdfProps) {
  const [isClient, setIsClient] = useState<boolean>(false)
  const [mergedPdfUrl, setMergedPdfUrl] = useState('');

  const MenuOptions = useMemo(() => {
    const $styles = useStyles()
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
  }, [props.menus, props.customer, props.event, props.order])

  useEffect(() => {
    (async () => {
      const titleBlob = b64ToBlob(await Services.PdfService.getPdf('titlePage'))
      const whoAreWeBlob = b64ToBlob(await Services.PdfService.getPdf('whoAreWe'))
      const finalBlob = b64ToBlob(await Services.PdfService.getPdf('finalPage'))
      const menuOptionsBlob = await pdf(MenuOptions).toBlob();
      const url = await getMergedPdfUrl([titleBlob, menuOptionsBlob, whoAreWeBlob, finalBlob])
      return setMergedPdfUrl(url);
    })()
  }, [props.menus, props.customer, props.event, props.order, MenuOptions])



  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return null

  return (
    <div>
      {
        mergedPdfUrl !== '' && (
          <iframe
            height={1000}
            src={`${mergedPdfUrl}`}
            title='pdf-viewer'
            width='100%s'
          ></iframe>
        )
      }
    </div>
  )
}
