'use client'
import React from 'react';
import { useEffect } from "react";
import { useStyles } from "./styles";
import { Services } from "@/services";
import { Prisma } from '@prisma/client';

export interface TopBarProps {
  leftComponent: React.ReactNode
  rightComponent: React.ReactNode
}

export function TopBar(props: TopBarProps) {
  const $styles = useStyles()
  const [rendered, setRendered] = React.useState(false)
  const [userRole, setUserRole] = React.useState<Prisma.UserGetPayload<{}>['role'] | null>(null)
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
      setUserRole(role)
    })()
    setRendered(true)
  }, [])

  if (!rendered) {
    return null
  }

  if (!userRole) {
    return null
  }

  if (userRole === 'GUEST') {
    return null
  }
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
