"use client"
import { colors } from "@/theme";
import { sizing } from "@/theme/sizing";
import { useState, useEffect } from "react";

export function useStyles(isMobile: boolean) {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return {
    root: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      height: '100%',
      width: '100%',
      backgroundColor: colors.background,
      paddingTop: sizing.images.lg.height + 40,
    } as React.CSSProperties,
    formContainer: {
      backgroundColor: colors.card,
      width: windowWidth > 952 ? '50%' : '90%',
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      padding: 40,
      borderRadius: 40,
    } as React.CSSProperties,
    headerContainer: {
      position: 'absolute',
      top: 40,
      left: 40,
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
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      gap: 20,
    } as React.CSSProperties,
    bottomContainer: {
      display: 'flex',
      width: '100%',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 20,
    } as React.CSSProperties,
  };
}
