"use client"
import Typography, { TypographyProps } from '@mui/material/Typography';
import React from 'react';

export interface TextProps {
  text: string;
  variant: TypographyProps['variant'] | 'body3'
  fontWeight?: TypographyProps['fontWeight']
  color?: TypographyProps['color']
  align?: TypographyProps['align']
}
export function Text(props: TextProps) {

  if (props.variant === 'body3') {
    return (
      <span>
        <Typography fontSize={8} align={props.align} color={props.color} fontWeight={props.fontWeight} variant={'inherit'}>
          {props.text}
        </Typography>
      </span>
    )
  }

  return (
    <Typography align={props.align} color={props.color} fontWeight={props.fontWeight} variant={props.variant}>
      {props.text}
    </Typography>
  )

}

