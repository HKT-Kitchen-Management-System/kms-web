import { WindowSize } from "@/hooks";
import { colors } from "@/theme";

export function useStyles() {
  return {
    root: {
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      paddingRight: 30,
      paddingLeft: 30,
      paddingTop: 30,
    } as React.CSSProperties,
    desktopLayout: {
      width: '100%',
      height: '80%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      gap: 50,
      flex: 1,
    } as React.CSSProperties,
    quoteContainer: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '90%',
      width: '100%',
    } as React.CSSProperties,
    mobileQuoteContainer: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%',
      width: '100%',
    } as React.CSSProperties,
    listContainer: {
      display: 'flex',
      justifyContent: 'center',
      flexDirection: 'column',
      alignItems: 'center',
      height: '90%',
      flex: 1,
      backgroundColor: 'white',
      width: '100%',
      paddingLeft: 20,
      paddingRight: 20,
      borderRadius: 20,
    } as React.CSSProperties,
    buttonOverlayContainer: {
      position: 'absolute',
      bottom: 20,
      left: '50%',
      transform: 'translateX(-50%)',
    } as React.CSSProperties,
    listWrapper: {
      position: 'relative',
      backgroundColor: 'white',
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      flexDirection: 'column',
      alignItems: 'center',
      borderWidth: 8,
      borderColor: colors.background,
      borderStyle: 'solid',
      borderRadius: 20,
      height: '90%',
    } as React.CSSProperties,
    mobileLayout: {
      height: '80%',
      width: '100%',
    } as React.CSSProperties,
    titleContainer: {
    } as React.CSSProperties,
    editListHeader: {
      display: 'flex',
      alignItems: 'center',
      padding: 20,
      flexDirection: 'column',
      backgroundColor: colors.background,
      width: '100%',
    } as React.CSSProperties,
    table: {
      alignItems: 'center',
      width: '100%',
    } as React.CSSProperties,
  }
}
