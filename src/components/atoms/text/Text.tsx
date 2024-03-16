"use client"
import Typography, { TypographyProps } from '@mui/material/Typography';

export interface TextProps {
  text: string;
  variant: TypographyProps['variant']
  fontWeight?: TypographyProps['fontWeight']
  color?: TypographyProps['color']
}
export function Text(props: TextProps) {

  return (
    <Typography color={props.color} fontWeight={props.fontWeight} variant={props.variant}>
      {props.text}
    </Typography>
  )

}

