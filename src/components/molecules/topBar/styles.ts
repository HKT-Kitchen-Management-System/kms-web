import { colors } from "@/theme";

export function useStyles() {
  return {
    root: {
      width: '100%',
      backgroundColor: colors.background,
      paddingLeft: 20,
      paddingRight: 20,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: 50,
    } as React.CSSProperties,
  }
}

