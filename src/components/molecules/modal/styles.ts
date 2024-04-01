import { colors } from "@/theme"
import { ModalProps } from "."

const sizeMap: { [key: string]: number } = {
  sm: 65,
  md: 75,
  lg: 99,
}

export function useStyles(props: ModalProps) {
  const size = props.size || "lg"
  const height = sizeMap[size]
  const width = sizeMap[size]
  const top = 100 / 2 - height / 2
  const left = 100 / 2 - width / 2

  const modal = {
    content: {
      zIndex: 2,
      borderRadius: '12px',
      borderColor: colors.background,
      borderWidth: "5px",
      borderStyle: "solid",
      width: `${width}%`,
      height: `${height}%`,
      top: `${top}%`,
      left: `${left}%`,
    } as React.CSSProperties,
    overlay: {
      display: "flex",
      zIndex: 20,
      justifyContent: "center",
      alignItems: "center",
      background: '#00000080',
    } as React.CSSProperties,
  }

  const contentContainer: React.CSSProperties = {
  }
  const content = {
  }

  const header: React.CSSProperties = {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
  }

  const exitButtonContainer: React.CSSProperties = {

  }

  const exitButton: React.CSSProperties = {
    border: "none",
    background: "none",
    cursor: "pointer",
  }

  return {
    exitButton,
    exitButtonContainer,
    header,
    modal,
    contentContainer,
    content,
  };
}
