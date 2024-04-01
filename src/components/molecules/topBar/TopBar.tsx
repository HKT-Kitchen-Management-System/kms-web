'use client'
import { useStyles } from "./styles";

export interface TopBarProps {
  leftComponent: React.ReactNode
  rightComponent: React.ReactNode
}

export function TopBar(props: TopBarProps) {
  const $styles = useStyles()
  return (
    <div style={$styles.root}>
      <div className="w-full">
        {props.leftComponent}
      </div>
      <div>
        {props.rightComponent}
      </div>
    </div>
  )
}
