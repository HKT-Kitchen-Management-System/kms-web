import { prisma } from "@/prisma";
import { nanoid } from "nanoid";
const MIN_LENGTH = 5;
const RETRY_LIMIT = 5;

async function idExistsInDb(id: string): Promise<boolean> {
  const existingUrl = await prisma.uRL.findFirst({
    where: {
      shortURL: id
    }
  });
  return !!existingUrl;
}

async function getLongestIdLength(): Promise<number> {
  const longestId = await prisma.uRL.findFirst({
    orderBy: {
      shortURL: 'desc'
    },
    select: {
      shortURL: true
    }
  });
  return longestId ? longestId.shortURL.length : MIN_LENGTH
}

async function generateNewUrlId(length: number): Promise<string> {
  let id = '';
  do {
    id = nanoid(length);
  } while (await idExistsInDb(id));
  return id;
}

export async function shortenURL(url: string): Promise<string> {
  const existingURL = await prisma.uRL.findFirst({
    where: {
      originalURL: url
    }
  });
  if (existingURL) {
    return existingURL.shortURL;
  }

  let longestIdLength = await getLongestIdLength();
  if (longestIdLength < RETRY_LIMIT) longestIdLength = MIN_LENGTH;
  let id = '';
  let retries = 0;
  while (retries < RETRY_LIMIT) {
    try {
      id = await generateNewUrlId(longestIdLength);
      break;
    } catch (error) {
      if (error instanceof Error && error.message === 'ID generation failed') {
        longestIdLength++;
      } else {
        throw error;
      }
    }
    retries++;
  }

  if (id === '') {
    throw new Error('Failed to generate unique ID.');
  }

  await prisma.uRL.create({
    data: {
      originalURL: url,
      shortURL: id
    }
  });

  return id;
}

export async function getURL(shortURL: string): Promise<string | null> {
  const url = await prisma.uRL.findUnique({
    where: {
      shortURL
    },
    select: {
      originalURL: true
    }
  });
  return url ? url.originalURL : null;
}
