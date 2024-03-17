import { TabsProps } from ".";

export function useStyles(props: TabsProps) {
  return {
    root: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    } as React.CSSProperties,
    labelsContainer: {
      display: "flex",
      width: 'fit-content',
      gap: "10px",
    } as React.CSSProperties,
    labelContainer: {
      padding: "5px",
    } as React.CSSProperties,
    leftLabelContainer: {
      paddingRight: "20px",
    } as React.CSSProperties,
    middleLabelContainer: {
      paddingRight: "20px",
    } as React.CSSProperties,
    rightLabelContainer: {
    } as React.CSSProperties,
    contentContainer: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      height: "100%",
      overflow: "auto",
    } as React.CSSProperties,
  }
}
