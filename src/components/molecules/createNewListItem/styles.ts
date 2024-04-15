import { colors } from "@/theme";

export function useStyles() {
  return {
    root: {
      display: 'flex',
      borderWidth: 1,
      borderColor: colors.neutralGrey[900],
      paddingTop: '2rem',
      paddingBottom: '2rem',
      backgroundColor: colors.teal,
      marginTop: '1rem',
      marginBottom: '1rem',
      borderRadius: '1rem',
      width: '24%',
      justifyContent: 'center',
    } as React.CSSProperties,
  }
}
