'use client'
import * as React from "react";
import { LoadingScreen } from "@/components/molecules/loadingScreen";
import { PdfView } from "@/components/atoms/pdfView";
import { MenuOptionsPdf } from "@/components/atoms/menuOptionsPdf";
import { MenuWithItems, OrderWithMenuOptionsAndShifts } from "@/types";

export interface OrderMenuPreviewProps {
  order: OrderWithMenuOptionsAndShifts
  menus: MenuWithItems[]
}

export function OrderMenuPreview(props: OrderMenuPreviewProps) {
  const [isClient, setIsClient] = React.useState(false)
  React.useEffect(() => { setIsClient(true) }, [])
  if (!isClient) return <LoadingScreen />
  return (
    <div className='w-full h-full'>
      <PdfView>
        <MenuOptionsPdf
          order={props.order}
          event={props.order.event}
          menus={props.menus}
        />
      </PdfView>
    </div>
  )
}
