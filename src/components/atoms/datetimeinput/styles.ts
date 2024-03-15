import { colors } from "@/theme";

export function useStyles() {
  return {
    input: {
      backgroundColor: 'white',
      borderColor: colors.neutralGrey['300'],
      borderWidth: 2,
      borderRadius: 4,
    } as React.CSSProperties,
    container: {
      display: 'flex',
      flexDirection: 'column',
    } as React.CSSProperties,
    label: {} as React.CSSProperties,
  }
}
