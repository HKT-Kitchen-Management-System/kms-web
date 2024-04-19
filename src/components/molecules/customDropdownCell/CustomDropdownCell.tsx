'use client'
import React, { useEffect } from 'react';
import { Prisma } from '@prisma/client';
import SelectInput from '@/components/atoms/selectinput/SelectInput';

export interface DropdownCellProps {
  src: string | null;
  size?: 'small' | 'normal' | 'large' | 'huge';
  rounded?: boolean;
}

type Shift = Prisma.ShiftGetPayload<{ include: { mealArtist: true, request: true, event: true } }>

export function CustomDropdownCellWithCb<T>(handleChange: (row: Shift, option: T) => void, optionMapReverse: { [key: string]: T }, optionMap: { [key: string]: string }, options: { label: string, value: string, bg: string }[]) {
  function DropdownCell(row: Shift) {
    const [value, setValue] = React.useState(optionMap[row.request.status])

    useEffect(() => {
      setValue(optionMap[row.request.status])
    }, [row])

    return (
      <div className='p-2 w-full'>
        <SelectInput
          options={options}
          value={value}
          setValue={(v) => { handleChange(row, optionMapReverse[v]); setValue(v) }}
          fullWidth={true}
          name='name'
        />
      </div>
    )
  }
  return DropdownCell
}
