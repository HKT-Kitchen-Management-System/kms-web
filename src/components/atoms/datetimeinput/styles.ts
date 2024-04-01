import { colors } from "@/theme";

export function useStyles(fullWidth: boolean | undefined) {
  return {
    input: {
      backgroundColor: 'white',
      borderColor: colors.neutralGrey['300'],
      borderWidth: 2,
      borderRadius: 4,
    } as React.CSSProperties,
    container: {
      width: fullWidth ? '100%' : 'auto',
      display: 'flex',
      flexDirection: 'column',
    } as React.CSSProperties,
    label: {} as React.CSSProperties,
  }
}
