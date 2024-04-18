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
  'ADMINISTRATOR': '4',
  'MANAGER': '3',
  'MEMBER': '2',
  'GUEST': '1'
}
const roleMapReverse: { [key: string]: User['role'] } = {
  '4': 'ADMINISTRATOR',
  '3': 'MANAGER',
  '2': 'MEMBER',
  '1': 'GUEST',
}

export function UserRoleDropdownCellWithCb(handleChange: (row: User, role: User['role']) => void) {
  function UserRoleDropDownCell(row: User, rowIndex: number, column: any, id: any) {
    const [value, setValue] = React.useState(roleMap[row.role])

    useEffect(() => {
      setValue(roleMap[row.role])
    }, [row])

    const options = useMemo(() => {
      return [{ label: 'GUEST', value: '1', bg: colors.gray }, { label: 'MEMBER', value: '2', bg: colors.gray }, { label: 'MANAGER', value: '3', bg: colors.gray }, { label: 'ADMINISTRATOR', value: '4', bg: colors.gray }]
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

  return UserRoleDropDownCell
}
