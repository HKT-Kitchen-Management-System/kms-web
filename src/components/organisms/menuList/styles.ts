export function useStyles() {
  return {
    listContainer: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      alignItems: 'center',
      overflow: 'scroll',
      gap: '5px',
    } as React.CSSProperties,
  }
}
