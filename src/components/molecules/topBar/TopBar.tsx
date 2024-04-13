'use client'
import React from 'react';
import { useEffect } from "react";
import { useStyles } from "./styles";
import { Services } from "@/services";
import { Prisma } from '@prisma/client';
import { Icon } from '@/components/atoms/icon';

export interface TopBarProps {
  leftComponent: React.ReactNode
  rightComponent: React.ReactNode
  sidebarToggled?: boolean
  setSidebarToggled?: (toggled: boolean) => void
  broken?: boolean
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
    <div className='w-full bg-background px-4 flex justify-between items-center h-[50px]'>
      <div className="w-full flex items-center gap-9">
        {
          props.broken &&
          <div>
            <Icon icon="MenuIcon" onClick={() => props.setSidebarToggled && props.setSidebarToggled(!props.sidebarToggled)} />
          </div>
        }
        <div>
          {props.leftComponent}
        </div>
      </div>
      <div>
        {props.rightComponent}
      </div>
    </div>
  )
}
