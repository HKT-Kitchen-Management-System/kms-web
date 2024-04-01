'use client'
import React, { useMemo } from 'react';
import { Prisma } from '@prisma/client';
import { colors } from '@/theme';
import SelectInput from '@/components/atoms/selectinput/SelectInput';

export interface DropdownCellProps {
  src: string | null;
  size?: 'small' | 'normal' | 'large' | 'huge';
  rounded?: boolean;
}

const statusMap: { [key: string]: string } = {
  'APPROVED': '3',
  'REJECTED': '2',
  'PENDING': '1',
  'WITHDRAWN': '2'
}
type Shift = Prisma.ShiftGetPayload<{ include: { mealArtist: true, request: true } }>
export function DropdownCell(row: Shift, rowIndex: number, column: any, id: any) {
  const [value, setValue] = React.useState(statusMap[row.request.status])
  console.log('value', value)

  const options = useMemo(() => {
    return [{ label: 'No Response', value: '1', bg: colors.gray }, { label: 'Not Available', value: '2', bg: colors.red }, { label: 'Available', value: '3', bg: colors.success }]
  }, [])
  return (
    <div className='p-2 w-full'>
      <SelectInput options={options} value={value} setValue={setValue} fullWidth={true} name='name' />
    </div>
  )
}
