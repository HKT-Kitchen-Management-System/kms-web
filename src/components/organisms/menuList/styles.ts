export function useStyles() {
  return {
    listContainer: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      width: 'fit-content',
      alignItems: 'center',
      overflow: 'scroll',
      gap: '5px',
    } as React.CSSProperties,
  }
}
