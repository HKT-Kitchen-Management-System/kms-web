import { Services } from "@/services";
import { Playground } from "./Playground";
import { clerkClient } from "@clerk/nextjs";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { NextRequest } from "next/server";
import { prisma } from "@/prisma";

const BASE_URL = 'http://localhost:3000'
export default async function Page() {

  const mealArtist = await Services.User.getUserById(11)
  if (!mealArtist) {
    return (
      <div>
        Meal Artist not found
      </div>
    )
  }

  console.log(mealArtist)
  const magicLink = await Services.User.generateMagicLink(mealArtist, 91)
  console.log(magicLink)

  return (
    <div>
      {magicLink}
    </div>
  )
  //
  // return (
  //
  //   <Playground mealArtist={mealArtist} />
  // )
}

