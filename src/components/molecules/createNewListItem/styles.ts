import { colors } from "@/theme";

export function useStyles() {
  return {
    root: {
      display: 'flex',
      backgroundColor: colors.card,
      padding: '1rem',
      borderRadius: '1rem',
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    } as React.CSSProperties,
  }
}
