'use client'
import { Prisma } from "@prisma/client";
import { fakeUserWithMeals } from "../../../types/fake-data1";

export function Playground({ mealArtist }: { mealArtist: Prisma.UserGetPayload<{}> }) {
  const fakeUsers = Array.from({ length: 10 }, (_, i) => fakeUserWithMeals());
  return (
    <div className="p-20 w-screen h-screen">
      {/* asdf */}
      {/* <PDFViewer style={{ width: '100%', height: '100%' }}> */}
      {/*   <Document> */}
      {/*     <MealArtistsAboutPdf users={fakeUsers} /> */}
      {/*   </Document> */}
      {/* </PDFViewer> */}
      {/**/}
    </div>
  )
}
