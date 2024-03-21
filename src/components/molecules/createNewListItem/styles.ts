import { colors } from "@/theme";

export function useStyles() {
  return {
    root: {
      display: 'flex',
      borderWidth: 1,
      borderColor: colors.background,
      paddingTop: '2rem',
      paddingBottom: '2rem',
      backgroundColor: "white",
      marginTop: '1rem',
      marginBottom: '1rem',
      borderRadius: '1rem',
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    } as React.CSSProperties,
  }
}
