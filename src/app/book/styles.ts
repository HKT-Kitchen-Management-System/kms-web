"use client"
import { WindowSize } from "@/hooks";
import { colors } from "@/theme";
import { sizing } from "@/theme/sizing";

export function useStyles(isMobile: boolean, windowSize: WindowSize) {
  return {
    root: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      height: '100%',
      width: '100%',
      backgroundColor: colors.background,
      paddingTop: 40,
      paddingBottom: sizing.images.lg.height + 40,
    } as React.CSSProperties,
    formContainer: {
      backgroundColor: colors.card,
      width: windowSize.width && windowSize.width > 952 ? '50%' : '90%',
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      padding: 40,
      borderRadius: 40,
    } as React.CSSProperties,
    headerContainer: {
      display: windowSize.width && windowSize.width > 977 ? 'flex' : 'none',
      position: 'absolute',
      top: 40,
      left: 40,
    } as React.CSSProperties,
    titleWrapper: {
      display: 'flex',
      gap: 20,
    } as React.CSSProperties,
    titleImageContainer: {
      display: windowSize.width && windowSize.width < 977 ? 'flex' : 'none',
      justifyContent: 'center',
      alignItems: 'center',
    } as React.CSSProperties,
    titleContainer: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      display: 'flex',
      flexDirection: 'column',
      marginBottom: 20,
    } as React.CSSProperties,
    topContainer: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      width: '100%',
      gap: 20,
    } as React.CSSProperties,
    topLeftContainer: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      width: '100%',
      minWidth: '258px',
      gap: 20,
    } as React.CSSProperties,
    topRightContainer: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-start',
      alignItems: 'center',
      width: '100%',
      gap: 30,
    } as React.CSSProperties,
    bottomContainer: {
      display: 'flex',
      width: '100%',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 20,
    } as React.CSSProperties,
    submitButtonContainer: {
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    } as React.CSSProperties,
    submitButton: {
      width: '50%',
    } as React.CSSProperties,
    submitButtonHelperText: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    } as React.CSSProperties,
    submitErrorButtonHelperText: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: colors.error[500],
    } as React.CSSProperties,
    errorBorder: {
      border: '2px solid ' + colors.error[500],
      borderRadius: "0.25rem",
    } as React.CSSProperties,
    normalBorder: {
      border: '2px solid ' + colors.primary,
      borderRadius: "0.25rem",
    } as React.CSSProperties,
    signin: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-start',
      alignItems: 'center',
      color: 'white',
      paddingTop: '30px',
    } as React.CSSProperties,
  };
}
