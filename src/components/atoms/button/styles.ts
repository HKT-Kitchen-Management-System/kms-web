import { colors } from "@/theme";
import { ButtonProps } from ".";

export type SizeMapType = keyof typeof sizeMap
export const sizeMap = {
  default: 'fit-content',
  sm: '83px',
  md: '100px',
  lg: '120px',
  xl: '150px',
  xxl: '200px',
  xxxl: '300px',
  huge: '500px',
} as const

const bgMap = {
  primary: colors.success,
  danger: colors.red,
  secondary: colors.gray,
  tertiary: colors.teal,
  warning: colors.warning,
  dark: colors.background,
}

export function useStyles(props: ButtonProps) {
  const bg = props.type || 'primary'
  return {
    buttonContainer: {
      width: props.fullWidth ? '100%' : sizeMap[props.size || 'default'],
    } as React.CSSProperties,
    button: {
      boxShadow: props.floating && 'rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px',
      border: '1px solid black',
      display: 'flex',
      justifyContent: 'center',
      gap: 20,
      alignItems: 'center',
      opacity: props.disabled ? 0.5 : 1,
      backgroundColor: bgMap[bg],
      width: '100%',
      padding: '10px 30px',
      height: '100%',
      borderRadius: 10,
    } as React.CSSProperties,
  }
}

