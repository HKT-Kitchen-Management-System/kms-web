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
      paddingTop: 10,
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
      height: '100%',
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
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      flex: 1,
      backgroundColor: 'white',
      borderWidth: 8,
      borderColor: colors.background,
      borderStyle: 'solid',
      width: '100%',
      paddingLeft: 20,
      height: '100%',
      paddingRight: 20,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
    } as React.CSSProperties,
    buttonOverlayContainer: {
      position: 'absolute',
      bottom: 20,
      marginTop: 20,
    } as React.CSSProperties,
    listWrapper: {

      position: 'relative',
      backgroundColor: 'white',
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      flexDirection: 'column',
      alignItems: 'center',
      borderRadius: 20,
      height: '100%',
    } as React.CSSProperties,
    mobileLayout: {
      height: '80%',
      width: '100%',
    } as React.CSSProperties,
    titleContainer: {
      width: '100%',
      paddingBottom: 10,

    } as React.CSSProperties,
    editListHeader: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
      paddingTop: 8,
      backgroundColor: colors.background,
      width: '100%',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
    } as React.CSSProperties,
  }
}
