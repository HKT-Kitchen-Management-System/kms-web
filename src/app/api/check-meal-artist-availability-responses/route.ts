import { checkMealArtistAvailabilityResponses } from '@/services/OrderService';
import { NextRequest, NextResponse } from 'next/server';

function authenticate(req: NextRequest) {
  if (!req.headers.get('authorization') ||
    req.headers.get('authorization')?.indexOf('Basic ') === -1) {
    return new Response("Authentication Required!", {
      status: 401,
    });
  }

  const a = req.headers.get('authorization')?.split(' ')[1]
  if (!a) {
    throw new Error('Authorization header missing or invalid');
  }
  const auth = Buffer.from(a, 'base64').toString().split(':');
  const username = auth[0];
  const password = auth[1];

  if (username !== process.env.CRON_JOB_USERNAME || password !== process.env.CRON_JOB_PASSWORD) {
    return new Response("Authentication Required!", {
      status: 401,
    });
  }
}

export async function GET(req: NextRequest) {
  try {
    authenticate(req);

    console.log('GET /api/check-meal-artist-availability-responses');
    await checkMealArtistAvailabilityResponses();

    return NextResponse.json({ status: 'ok' });
  } catch (error) {
    console.error('Error handling request:', error);
    return new Response("Authentication Required!", {
      status: 401,
    });
  }
}
