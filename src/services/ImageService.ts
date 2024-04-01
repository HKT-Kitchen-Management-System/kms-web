"use server"

import { utapi } from "@/server/uploadthing"

export async function deleteImage(image: string) {
  await utapi.deleteFiles([image])
}
