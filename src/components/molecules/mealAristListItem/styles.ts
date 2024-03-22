import { colors } from "@/theme";

export function useStyles() {
  return {
    root: {
      // marginTop: '1rem',
      // // marginBottom: '1rem',
      borderWidth: 1,
      borderColor: colors.background,
      display: 'flex',
      backgroundColor: 'white',
      padding: '1rem',
      borderRadius: '1rem',
      justifyContent: 'space-between',
      width: '100%',
      alignItems: 'center',
    } as React.CSSProperties,
    left: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'flex-start',
      maxWidth: '80%',
    } as React.CSSProperties,
    right: {} as React.CSSProperties,
  }
}
