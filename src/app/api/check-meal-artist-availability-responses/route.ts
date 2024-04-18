import { checkMealArtistAvailabilityResponses } from '@/services/OrderService';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  console.log('GET /api/check-meal-artist-availability-responses');
  try {
    await checkMealArtistAvailabilityResponses()
  } catch (error) {
    console.error('Error checking meal artist availability responses:', error)
  }
  return NextResponse.json({
    status: 'ok',
  })
}
