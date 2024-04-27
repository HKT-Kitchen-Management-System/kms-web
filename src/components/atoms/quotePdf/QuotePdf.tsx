'use client'
import { MenuWithItems } from "@/types";
import { pdf } from '@react-pdf/renderer';
import { Customer, Event, Order, User } from "@prisma/client";
import { Document } from '@react-pdf/renderer';
import React, { useEffect, useMemo, useState } from 'react';
import { MenuPdf } from "../menuPdf";
import { Services } from '@/services';
import { b64ToBlob, getMergedPdfUrl } from '@/utils/pdf';
import { MealArtistsAboutPdf } from "../mealArtistsAboutPdf";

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
    const items: any = []
    const mealArtists: User[] = []
    for (let i = 0; i < props.menus.length; i++) {
      for (let j = 0; j < props.menus[i].items.length; j++) {
        for (let k = 0; k < props.menus[i].items[j].mealArtists.length; k++) {
          mealArtists.push(props.menus[i].items[j].mealArtists[k])
        }
      }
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
      <Document>
        {
          items.map((item: any, index: number) => (
            <React.Fragment key={index}>
              {item}
            </React.Fragment>
          ))
        }
        {/* <MealArtistsAboutPdf users={mealArtists.filter((v, i, a) => a.findIndex(t => (t.id === v.id)) === i)} /> */}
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
