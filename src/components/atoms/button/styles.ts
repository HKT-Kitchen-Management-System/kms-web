import { colors } from "@/theme";

export function useStyles() {
  return {
    button: {
      backgroundColor: colors.teal,
      padding: '10px 30px',
      borderRadius: 10,
    } as React.CSSProperties,
  }
}
