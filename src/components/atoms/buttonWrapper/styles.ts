import { ButtonWrapperProps } from ".";

export function useStyles(props: ButtonWrapperProps) {
  return {
    buttonContainer: {
      width: props.fullWidth ? '100%' : 'fit-content',
      backgroundColor: 'green'
    } as React.CSSProperties,
    button: {
      width: props.fullWidth ? '100%' : 'fit-content',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      opacity: props.disabled ? 0.5 : 1,
    } as React.CSSProperties,
  }
}
