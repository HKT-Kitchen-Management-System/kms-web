'use client'
import React, { useEffect, useMemo } from 'react';
import { Prisma } from '@prisma/client';
import { colors } from '@/theme';
import SelectInput from '@/components/atoms/selectinput/SelectInput';

export interface DropdownCellProps {
  src: string | null;
  size?: 'small' | 'normal' | 'large' | 'huge';
  rounded?: boolean;
}

const statusMap: { [key: string]: string } = {
  'WITHDRAWN': '4',
  'APPROVED': '3',
  'REJECTED': '2',
  'PENDING': '1',
}
const statusMapReverse: { [key: string]: Shift['request']['status'] } = {
  '4': 'WITHDRAWN',
  '3': 'APPROVED',
  '2': 'REJECTED',
  '1': 'PENDING'
}

type Shift = Prisma.ShiftGetPayload<{ include: { mealArtist: true, request: true, event: true } }>

export function DropdownCellWithCb(handleAvailabilityChange: (row: Shift, status: Shift['request']['status']) => void) {
  function DropdownCell(row: Shift) {
    const [value, setValue] = React.useState(statusMap[row.request.status])
    const [prevValue, setPrevValue] = React.useState(statusMap[row.request.status])
    useEffect(() => {
      // prevent running on first render
      if (value === prevValue) {
        console.log('returning because value is the same')
        return
      }
      handleAvailabilityChange(row, statusMapReverse[value])
    }, [value, row])
    const options = useMemo(() => {
      return [{ label: 'No Response', value: '1', bg: colors.gray }, { label: 'Not Available', value: '2', bg: colors.red }, { label: 'Available', value: '3', bg: colors.success }, { label: 'Withdrawn', value: '4', bg: colors.red }]
    }, [])
    return (
      <div className='p-2 w-full'>
        <SelectInput
          options={options}
          value={value}
          setValue={(v) => { setValue(prev => { setPrevValue(prev); return v }) }}

          fullWidth={true}
          name='name'
        />
      </div>
    )
  }
  return DropdownCell
}
