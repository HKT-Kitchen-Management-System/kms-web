'use client';
import { ChipGroup } from '@/components/molecules/chipGroup';
import { OrderWithMenuOptionsAndShifts } from '@/types';
import * as React from 'react';

export function MealArtistAvailabilityCell(row: OrderWithMenuOptionsAndShifts, rowIndex: number, column: any, id: any) {
  return (
    <div key={id} className='pt-2'>
      <ChipGroup rows={[
        [
          { label: `${getAvailableCounts(row).available} No Response`, type: 'gray', size: 'small' },
          { label: `${getAvailableCounts(row).available} Unavailable`, type: 'red', size: 'small' }
        ],
        [
          { label: `${getAvailableCounts(row).available} Available`, type: 'green', size: 'small' }
        ],
      ]} />
    </div>
  );
}

export function getAvailableCounts(row: OrderWithMenuOptionsAndShifts): { available: number, unavailable: number, noResponse: number } {
  let available = 0;
  let unavailable = 0;
  let noResponse = 0;
  for (const shift of row.shifts) {
    if (shift.request.status === 'APPROVED') {
      available++;
    }
    if (shift.request.status === 'REJECTED') {
      unavailable++;
    }
    if (shift.request.status === 'PENDING') {
      noResponse++;
    }
  }
  return { available, unavailable, noResponse };
}
