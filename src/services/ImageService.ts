"use server"

import { utapi } from "@/server/uploadthing"

export async function deleteImage(image: string) {
  console.log("Deleting image", image)
  const res = await utapi.deleteFiles([image])
  console.log("Delete response", res)
}
