import PDFMerger from 'pdf-merger-js/browser';
import dayjs from 'dayjs';

export function b64ToBlob(b64: string | null): Blob {
  if (!b64) {
    throw new Error('b64 is undefined')
  }
  const buf = Buffer.from(b64, 'base64')
  const blob = new Blob([buf], { type: 'application/pdf' })
  return blob
}

export async function getMergedPdfUrl(blobs: Blob[]) {
  const merger = new PDFMerger();

  for (const blob of blobs) {
    await merger.add(blob)
  }

  const currentDate = dayjs().format('YYYY-MM-DD');
  const title = `Her Kitchen Table Quote - ${currentDate}`

  await merger.setMetadata({
    producer: "pdf-merger-js based script",
    title: title,
  });

  const mergedPdf = await merger.saveAsBlob();

  return URL.createObjectURL(mergedPdf);
}


