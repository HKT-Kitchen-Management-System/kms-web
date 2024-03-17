'use client'
import { Order, Event, Customer, Menu } from "@prisma/client";
import { Page, Text as PdfText, View, Document, PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import { useStyles } from "./styles";
import { QuotePdf } from "@/components/atoms/quotePdf";
import { Button } from "@/components/atoms/button";
import { MenuWithItems } from "@/types";
import { Text } from "@/components/atoms/text";

export interface QuotePreviewProps {
  order: Order
  event: Event
  customer: Customer
  menus: MenuWithItems[]
}
export function QuotePreview(props: QuotePreviewProps) {
  const $styles = useStyles()
  return (
    <div style={$styles.root}>
      <div style={$styles.title}>
        <Text text="Preview" variant="h3" color={'snow'} />
      </div>
      <div style={$styles.pdf}>
        <PDFViewer showToolbar={false} className="w-full h-full">
          <QuotePdf order={props.order} event={props.event} menus={props.menus} customer={props.customer} />
        </PDFViewer>
      </div>
      {/* <div style={$styles.button}> */}
      {/*   <PDFDownloadLink className="w-2/3 shadow-card shadow-2xl" document={<QuotePdf order={props.order} event={props.event} menus={props.menus} customer={props.customer} />} fileName="quote.pdf"> */}
      {/*     {({ blob, url, loading, error }) => */}
      {/*       !loading && <Button iconLeft="SaveAlt" floating fullWidth loading={loading} text="Download" onClick={() => { }} /> */}
      {/*     } */}
      {/*   </PDFDownloadLink> */}
      {/* </div> */}
    </div>
  )
}
