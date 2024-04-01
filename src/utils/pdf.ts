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

export async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (reader.result) {
        resolve(reader.result.toString());
      }
    };
  })
}

// example
// export const getBase64 = (file: File) => {
//   return new Promise(resolve => {
//     let fileInfo;
//     let baseURL = "";
//     // Make new FileReader
//     let reader = new FileReader();
//
//     // Convert the file to base64 text
//     reader.readAsDataURL(file);
//
//     // on reader load somthing...
//     reader.onload = () => {
//       // Make a fileInfo Object
//       console.log("Called", reader);
//       if (reader.result) {
//         baseURL = reader.result.toString();
//         console.log(baseURL);
//         resolve(baseURL);
//       }
//     };
//     console.log(fileInfo);
//   });
// };
//
//
