export function useStyles() {
  return {
    children: {
      height: '95vh',
      width: '100%',
      backgroundColor: 'white',
      overflow: 'auto',
    } as React.CSSProperties,
    island: {
      minHeight: '5vh',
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
