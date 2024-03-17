import { colors } from "@/theme";
import { TabsProps } from ".";

export function useStyles(props: TabsProps) {
  return {
    root: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
    } as React.CSSProperties,
    labelsContainer: {
      display: "flex",
      width: 'fit-content',
      gap: "10px",
      // borderBottomWidth: "2px",
      // borderBottomStyle: "solid",
      // borderBottomColor: colors.neutralGrey['400']
    } as React.CSSProperties,
    labelContainer: {
      padding: "5px",
    } as React.CSSProperties,
    leftLabelContainer: {
      paddingRight: "20px",
      // borderRightWidth: "2px",
      // borderRightStyle: "solid",
      // borderRightColor: colors.neutralGrey['400']
    } as React.CSSProperties,
    middleLabelContainer: {
      paddingRight: "20px",
      // borderRightWidth: "2px",
      // borderRightStyle: "solid",
      // borderRightColor: colors.neutralGrey['400']

    } as React.CSSProperties,
    rightLabelContainer: {
    } as React.CSSProperties,
    contentContainer: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    } as React.CSSProperties,
  }
}
