"use client"
import { useStyles } from "./styles";

export interface SidebarTopbarLayoutProps {
  sidebar: React.ReactNode
  topbar: React.ReactNode
  children: React.ReactNode
  mobile: boolean
}
export function SidebarTopbarLayout(props: SidebarTopbarLayoutProps) {
  const $styles = useStyles()

  return (
    <div style={$styles.container}>
      {!props.mobile && props.sidebar}
      <div style={$styles.content}>
        <div style={$styles.island}>
          {props.topbar}
        </div>
        <div style={$styles.children}>{props.children}</div>
      </div>
    </div>
  );
}
