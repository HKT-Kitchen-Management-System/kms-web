"use server"

import { utapi } from "@/app/server/uploadthing"

export async function deleteImage(image: string) {
  await utapi.deleteFiles([image])
}
