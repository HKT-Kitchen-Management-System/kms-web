"use client"
import React, { useEffect } from "react";
import { useStyles } from "./styles";
import { Services } from "@/services";
import { Prisma } from "@prisma/client";

export interface SidebarTopbarLayoutProps {
  sidebar: React.ReactNode
  topbar: React.ReactNode
  children: React.ReactNode
  mobile: boolean
}
export function SidebarTopbarLayout(props: SidebarTopbarLayoutProps) {
  const $styles = useStyles()
  const [userType, setUserType] = React.useState<Prisma.UserGetPayload<{}>['type'] | null>(null)
  const [userRole, setUserRole] = React.useState<Prisma.UserGetPayload<{}>['role'] | null>(null)
  const [rendered, setRendered] = React.useState(false)
  useEffect(() => {
    (async () => {
      const type = await Services.User.getCurrentUserType()
      const role = await Services.User.getCurrentUserRole()
      if (!type) {
        return
      }
      if (!role) {
        return
      }
      setUserType(type)
      setUserRole(role)
    })()
    setRendered(true)
  }, [])

  if (userRole === 'GUEST') return (<>{props.children}</>)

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
