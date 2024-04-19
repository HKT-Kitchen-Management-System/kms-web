'use client'
import React, { useEffect, useMemo } from 'react';
import { User } from '@prisma/client';
import { colors } from '@/theme';
import SelectInput from '@/components/atoms/selectinput/SelectInput';

export interface DropdownCellProps {
  src: string | null;
  size?: 'small' | 'normal' | 'large' | 'huge';
  rounded?: boolean;
}

const roleMap: { [key: string]: string } = {
  'USER': '3',
  'SYSTEM': '2',
  'MEAL_ARTIST': '1',
}
const roleMapReverse: { [key: string]: User['type'] } = {
  '3': 'USER',
  '2': 'SYSTEM',
  '1': 'MEAL_ARTIST',
}

export function UserTypeDropdownCellWithCb(handleChange: (row: User, type: User['type']) => void) {
  function UserTypeDropDownCell(row: User, rowIndex: number, column: any, id: any) {
    const [value, setValue] = React.useState(roleMap[row.type])

    useEffect(() => {
      setValue(roleMap[row.type])
    }, [row])

    const options = useMemo(() => {
      return [{ label: 'MEAL ARTIST', value: '1', bg: colors.gray }, { label: 'SYSTEM', value: '2', bg: colors.gray }, { label: 'USER', value: '3', bg: colors.gray }]
    }, [])

    return (
      <div className='p-2 w-full'>
        <SelectInput
          options={options}
          value={value}
          setValue={(v) => { handleChange(row, roleMapReverse[v]); setValue(v) }}
          fullWidth={true}
          name='name'
        />
      </div>
    )
  }

  return UserTypeDropDownCell
}
