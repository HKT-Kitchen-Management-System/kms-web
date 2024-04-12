'use client'
import React, { } from 'react';
import { Button, ButtonProps } from '@/components/atoms/button';
import { Order } from '@/components/organisms/mealArtistConfirmedOrdersTable';

export interface ButtonCellProps {
  src: string | null;
  size?: 'small' | 'normal' | 'large' | 'huge';
  rounded?: boolean;
}

export function ButtonCellWithCb(params: ButtonProps, handleButtonClick: (row: Order) => void) {
  function ButtonCell(row: any, rowIndex: number, column: any, id: any) {
    function onClick() {
      console.log('button clicked row', row)
      handleButtonClick(row)
    }
    return (
      <div className='p-2 w-full'>
        <Button {...{ ...params, onClick: onClick }} />
      </div>
    )
  }

  return ButtonCell
}
