import { colors } from "@/theme";

export function useStyles() {
  return {
    root: {
      width: '100%',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    } as React.CSSProperties,
    content: {
      backgroundColor: colors.card,
      borderRadius: '1rem',
      padding: '1rem',
      display: 'flex',
      width: '50%',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
    } as React.CSSProperties,

  }
}
