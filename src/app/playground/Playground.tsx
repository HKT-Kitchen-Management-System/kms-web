'use client'
import { useEffect, useState } from "react"
import PDFMerger from 'pdf-merger-js/browser';
import { pdf } from '@react-pdf/renderer';
import { Quixote } from "./Pdf";
import { Button } from "@/components/atoms/button";
import { Services } from "@/services";
import { QuotePdf } from "@/components/atoms/quotePdf";

export function Playground() {
  // const [isClient, setIsClient] = useState<boolean>(false)
  // const [file1, setFile1] = useState<File | null>(null)
  // const [file2, setFile2] = useState<File | null>(null)
  // const [mergedPdfUrl, setMergedPdfUrl] = useState('');
  // const [blobs, setBlobs] = useState<Blob[]>([])
  // const [urls, setUrls] = useState<string[]>([])
  //
  // useEffect(() => {
  //   (async () => {
  //     const bufStrs = await Services.PdfService.getAllPdfs()
  //     if (!bufStrs) {
  //       return;
  //     }
  //     console.log('bufStrs', bufStrs)
  //     const bufs = bufStrs.map((bufStr: any) => new Buffer(bufStr, 'base64'))
  //     const urls = bufs.map(buf => URL.createObjectURL(new Blob([buf], { type: 'application/pdf' })))
  //     setUrls(urls)
  //     // setBlobs(pdfs)
  //     // const urls = pdfs.map(pdf => URL.createObjectURL(pdf))
  //     // setUrls(urls)
  //   })()
  // }, [])
  // // const [instance, updateInstance] = usePDF({ document: Quixote });
  //
  //
  // useEffect(() => {
  //   setIsClient(true)
  // }, [])
  //
  // function handleFileChange1(e: React.ChangeEvent<HTMLInputElement>) {
  //   if (e.target.files) {
  //     setFile1(e.target.files[0])
  //   }
  // }
  //
  // function handleFileChange2(e: React.ChangeEvent<HTMLInputElement>) {
  //   if (e.target.files) {
  //     setFile2(e.target.files[0])
  //   }
  // }
  //
  // function handleUpload() {
  //   (async () => {
  //     if (!file1) {
  //       return;
  //     }
  //     const buf = await file1?.arrayBuffer()
  //     if (!buf) {
  //       return;
  //     }
  //     const b64 = Buffer.from(buf).toString('base64')
  //
  //     await Services.PdfService.uploadPdf(file1?.name, b64)
  //   })()
  //
  // }
  //
  // function merge() {
  //   (async () => {
  //     console.log('button clicked')
  //     const pdf1Path = '/test1.pdf'
  //     const pdf2Path = '/test2.pdf'
  //
  //     const pdf1Res = await fetch(pdf1Path).then(res => res.arrayBuffer());
  //     const pdf2Res = await fetch(pdf2Path).then(res => res.arrayBuffer());
  //     const blob1 = new Blob([pdf1Res], { type: 'application/pdf' })
  //     const blob2 = new Blob([pdf2Res], { type: 'application/pdf' });
  //     const merger = new PDFMerger();
  //     const blob = await pdf(Quixote).toBlob();
  //     console.log('blob1', blob1)
  //
  //
  //     // if (!file1 || !file2 || !blob || !blob1 || !blob2) {
  //     //   return;
  //     // }
  //
  //     await merger.add(blob1);
  //     await merger.add(blob)
  //     await merger.add(blob2)
  //     await merger.setMetadata({
  //       producer: "pdf-merger-js based script"
  //     });
  //
  //     const mergedPdf = await merger.saveAsBlob();
  //     const url = URL.createObjectURL(mergedPdf);
  //
  //     return setMergedPdfUrl(url);
  //   })()
  // }


  // file upload component for pdf
  return (
    <div className="p-20">

      {/* <input type="file" onChange={handleFileChange1} /> */}
      {/* <div> */}
      {/*   {file1 && <div>{file1.name}</div>} */}
      {/* </div> */}
      {/* <input type="file" onChange={handleFileChange2} /> */}
      {/* <div> */}
      {/*   {file2 && <div>{file2.name}</div>} */}
      {/* </div> */}
      {/* <Button onClick={merge} text="Merge" /> */}
      {/* <Button onClick={handleUpload} text="Upload File 1" /> */}
      {/**/}
      {/* { */}
      {/*   urls.map((url, index) => { */}
      {/*     return ( */}
      {/*       <div key={index}> */}
      {/*         <iframe */}
      {/*           height={1000} */}
      {/*           src={`${url}`} */}
      {/*           title='pdf-viewer' */}
      {/*           width='100%s' */}
      {/*         ></iframe> */}
      {/*       </div> */}
      {/*     ) */}
      {/*   }) */}
      {/* } */}
      {/**/}
      {/* { */}
      {/*   mergedPdfUrl !== '' && ( */}
      {/*     <iframe */}
      {/*       height={1000} */}
      {/*       src={`${mergedPdfUrl}`} */}
      {/*       title='pdf-viewer' */}
      {/*       width='100%s' */}
      {/*     ></iframe> */}
      {/*   ) */}
      {/* } */}
      {/* <PDFViewer height={'1000px'} width={'100%'}> */}
      {/*   <Quixote /> */}
      {/* </PDFViewer> */}
    </div>
  )
}
