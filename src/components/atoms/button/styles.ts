import { colors } from "@/theme";
import { ButtonProps } from ".";

export function useStyles(props: ButtonProps) {
  return {
    buttonContainer: {
      width: props.fullWidth ? '100%' : 'fit-content',
    } as React.CSSProperties,
    button: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      opacity: props.disabled ? 0.5 : 1,
      backgroundColor: colors.teal,
      width: props.fullWidth ? '100%' : 'auto',
      padding: '10px 30px',
      borderRadius: 10,
    } as React.CSSProperties,
  }
}
