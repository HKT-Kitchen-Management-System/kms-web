import React from 'react';
import { ChipProps, Chip } from '../../atoms/chip/Chip';

export interface ChipGroupProps {
  rows: ChipProps[][]
}

export function ChipGroup(props: ChipGroupProps) {
  return (
    <div className='grid-cols-2'>
      {
        props.rows.map((chips: ChipProps[], index) => (
          <div key={index} className='flex mb-2 gap-2'>
            {
              chips.map((chip, index) => (
                <Chip fullWidth key={index} {...chip} />
              ))
            }
          </div>
        ))
      }
    </div>
  )
}
