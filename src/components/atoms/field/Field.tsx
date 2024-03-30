import React from 'react';
import { Text } from '../text';

export interface FieldProps {
  label: string;
  value: string;
  size: 'small' | 'medium' | 'large';
  left?: boolean;
  disabled?: boolean;
}


const paddingMap = {
  small: ' px-2',
  medium: 'py-2 px-4',
  large: 'py-1.5 px-3'
}



export function Field(props: FieldProps) {
  return (
    <div className={`w-full ${props.disabled && "opacity-60"}`}>
      <div className='pl-4'>
        <Text text={props.label} variant={props.size == 'large' ? 'body1' : props.size === 'small' ? 'body3' : 'body2'} color={'black'} />
      </div>
      <div
        className={` justify-${props.left ? 'start' : 'center'} ${props.disabled && 'bg-gray'} relative grid select-none items-center whitespace-nowrap rounded-xl border border-gray-900 font-sans text-xs font-bold text-gray-700 w-full`}
      >
        <div className={`flex gap-2 ${paddingMap[`${props.size}`]} w-full text-wrap`}>
          <Text text={props.value} variant={props.size == 'large' ? 'body1' : props.size === 'small' ? 'body3' : 'body2'} color={'black'} />
        </div>
      </div>
    </div>
  )
}
