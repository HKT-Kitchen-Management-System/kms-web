import { prisma } from "@/prisma";

export async function shortenURL(url: string) {
  const existingURL = await prisma.uRL.findFirst({
    where: {
      originalURL: url
    }
  })
  if (existingURL) {
    return existingURL
  }
  return await prisma.uRL.create({
    data: {
      originalURL: url,
    }
  })
}

export async function getURL(id: number) {
  return await prisma.uRL.findUnique({
    where: {
      id
    }
  })
}
