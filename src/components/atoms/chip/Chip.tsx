import React from 'react';
import { Text } from '../text';
import { colors } from '@/theme';
import { Icon, IconType } from '../icon';

export interface ChipProps {
  label: string;
  type: 'green' | 'red' | 'blue' | 'orange' | 'gray' | 'purple'
  size: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  leftIcon?: IconType;
  onLeftIconClick?: () => void;
  rightIcon?: IconType;
  onRightIconClick?: () => void;
}

const colorMap = {
  green: colors.success,
  red: colors.red,
  blue: colors.blue,
  orange: colors.warning,
  gray: colors.gray,
  purple: colors.purple
}

const paddingMap = {
  small: ' px-2',
  medium: 'py-2 px-4',
  large: 'py-1.5 px-3'

}



export function Chip(props: ChipProps) {
  return (
    <div style={{ backgroundColor: colorMap[`${props.type}`], width: props.fullWidth ? '100%' : undefined }} className=' justify-center relative grid select-none items-center whitespace-nowrap rounded-lg border border-gray-900 font-sans text-xs font-bold uppercase text-gray-700'>
      <div className={`flex gap-2 ${paddingMap[`${props.size}`]}`}>
        {props.leftIcon && <Icon onClick={props.onLeftIconClick} icon={props.leftIcon} color='black' />}
        <Text text={props.label} variant={props.size == 'large' ? 'body1' : props.size === 'small' ? 'body3' : 'body2'} color={'black'} />
        {props.rightIcon && <Icon onClick={props.onRightIconClick} icon={props.rightIcon} color='black' />}
      </div>
    </div>
  )
}
