'use client'
import React, { useEffect, useMemo } from 'react';
import { Order } from '@prisma/client';
import { colors } from '@/theme';
import SelectInput from '@/components/atoms/selectinput/SelectInput';

export interface DropdownCellProps {
  src: string | null;
  size?: 'small' | 'normal' | 'large' | 'huge';
  rounded?: boolean;
}

const subStatusMap: { [key: string]: string } = {
  'AWAITING_MEALS': '1',
  'AWAITING_MEAL_ARTISTS': '2', 
  'AWAITING_CUSTOMER':'3',
  'AWAITING_HKT': '4',
  'BLOCKED': '5',
  'DELIVERY_UNCONFIRMED': '6',
  'DELIVERY_CONFIRMED': '7',
}
const subStatusMapReverse: { [key: string]: Order['substatus'] } = {
  '1': 'AWAITING_MEALS',
  '2': 'AWAITING_MEAL_ARTISTS',
  '3': 'AWAITING_CUSTOMER',
  '4': 'AWAITING_HKT',
  '5': 'BLOCKED',
  '6': 'DELIVERY_UNCONFIRMED',
  '7': 'DELIVERY_CONFIRMED',
  

}

export function SubStatusDropdownCellWithCb(handleChange: (row: Order, role: Order['substatus']) => void) {
  function UserRoleDropDownCell(row: Order, rowIndex: number, column: any, id: any) {
    const [value, setValue] = React.useState(subStatusMap[row.substatus])

    useEffect(() => {
      handleChange(row, subStatusMapReverse[value])
    }, [value, row])

    const options = useMemo(() => {
      return [{ label: 'GUEST', value: '1', bg: colors.gray }, { label: 'MEMBER', value: '2', bg: colors.gray }, { label: 'MANAGER', value: '3', bg: colors.gray }, { label: 'ADMINISTRATOR', value: '4', bg: colors.gray }]
    }, [])

    return (
      <div className='p-2 w-full'>
        <SelectInput options={options} value={value} setValue={setValue} fullWidth={true} name='name' />
      </div>
    )
  }

  return UserRoleDropDownCell
}
