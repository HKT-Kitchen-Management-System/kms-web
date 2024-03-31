import { colors } from "@/theme";

export function useStyles() {
  return {
    root: {
      height: '100%',
      width: '100%',
      backgroundColor: colors.background,
      padding: 20,
      borderRadius: 20,
      flex: 10,
      overflow: 'hidden',
      position: 'relative',
      overflowY: 'auto',
    } as React.CSSProperties,
    title: {
      position: 'absolute',
      width: '90%',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      paddingTop: 20,
      top: 0,
    } as React.CSSProperties,
    pdf: {
      position: 'absolute',
      width: '98%',
      left: '50%',
      top: '10%',
      transform: 'translateX(-50%)',
      height: '90%',
    } as React.CSSProperties,
    button: {
      position: 'absolute',
      width: '50%',
      left: '50%',
      transform: 'translateX(-50%)',
      bottom: '5%',

    } as React.CSSProperties,
  }
}

