"use server"
import { writeFile, readFile, readdir } from "fs/promises";
import path from "path";
// export const pdfs = [
//   'titlePage',
//   'finalPage',
// ] as const
// export type PdfFileName = typeof pdfs[number]
const pdfBaseUrl = 'public/pdfs'
const suffix = '.pdf'
const pdfPath = path.join(process.cwd(), pdfBaseUrl)

export async function getPdfNames(): Promise<string[]> {
  const files = await readdir(pdfPath)
  return files.map(file => file.replace(suffix, ''))
}

export async function getPdf(fileName: string): Promise<string | null> {
  const p = path.join(pdfPath, `${fileName}${suffix}`)
  const buf = await readFile(p)
  const bufStr = buf.toString('base64')
  return bufStr
}

export async function getPdfsByNames(fileNames: string[]): Promise<string[]> {
  const bufStrs = []
  for (const fileName of fileNames) {
    const buf = await readFile(`${pdfBaseUrl}/${fileName}`)
    bufStrs.push(buf.toString('base64'))
  }
  return bufStrs
}

export async function getAllPdfs() {
  const fileNames = await readdir(pdfPath)
  const bufStrs = []
  for (const fileName of fileNames) {
    const buf = await readFile(`${pdfBaseUrl}/${fileName}`)
    bufStrs.push(buf.toString('base64'))
  }
  return bufStrs
}

export async function uploadPdf(fileName: string, pdfB64: string): Promise<void> {
  const pdfBuf = Buffer.from(pdfB64, 'base64')
  const p = path.join(pdfBaseUrl, fileName)
  await writeFile(p, pdfBuf)
}

// export async function getPdf(fileName: PdfFileName): Promise<Blob | null> {
//   const pdfRes = await fetch(`${pdfBaseUrl}${fileName}${suffix}`).then(res => res.arrayBuffer());
//   const pdfBlob = new Blob([pdfRes], { type: 'application/pdf' });
//   return pdfBlob
// }
