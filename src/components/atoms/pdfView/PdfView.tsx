'use client'
import { pdf } from '@react-pdf/renderer';
import React, { useEffect, useState } from 'react';
import { getMergedPdfUrl } from '@/utils/pdf';

export interface PdfViewProps {
  children?: React.ReactNode
}

export function PdfView(props: PdfViewProps) {
  const [isClient, setIsClient] = useState<boolean>(false)
  const [pdfUrl, setPdfUrl] = useState('');

  useEffect(() => {
    (async () => {
      const blob = await pdf(props.children as any).toBlob();
      const url = await getMergedPdfUrl([blob])
      return setPdfUrl(url);
    })()
  }, [props.children])



  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return null

  return (
    <div>
      {
        pdfUrl !== '' && (
          <iframe
            height={1000}
            src={`${pdfUrl}`}
            title='pdf-viewer'
            width='100%s'
          ></iframe>
        )
      }
    </div>
  )
}

