export function useStyles() {
  return {
    children: {
      paddingTop: '20px',
      height: '100%',
      width: '100%',
      backgroundColor: 'white',
    } as React.CSSProperties,
    island: {
      maxHeight: '100vh',
      paddingRight: '1vh,'
    } as React.CSSProperties,
    content: {
      flex: '1',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      maxHeight: '100vh',
      width: ' 100%',
      overflow: 'auto',
    } as React.CSSProperties,
    container: {
      display: 'flex',
      height: '100%',
      width: '100%',
    } as React.CSSProperties,
  }
}

