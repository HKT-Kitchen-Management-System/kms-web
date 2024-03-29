export function useStyles() {
  return {
    listContainer: {
      marginTop: '10px',
      overflow: 'auto',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      alignItems: 'center',
      gap: '5px',
    } as React.CSSProperties,
  }
}
