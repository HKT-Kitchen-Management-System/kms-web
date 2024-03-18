"use client"
import React from 'react'
import Typography, { TypographyProps } from '@mui/material/Typography';

export interface TextProps {
  text: string;
  variant: TypographyProps['variant']
  fontWeight?: TypographyProps['fontWeight']
  color?: TypographyProps['color']
  align?: TypographyProps['align']
}
export function Text(props: TextProps) {
  return (
    <Typography align={props.align} color={props.color} fontWeight={props.fontWeight} variant={props.variant}>
      {props.text}
    </Typography>
  )

}

