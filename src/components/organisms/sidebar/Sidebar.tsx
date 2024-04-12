'use client'
import React from 'react';
import { useEffect } from 'react';
import { MealArtistSidebar } from './MealArtistSidebar';
import { AdminSidebar } from './AdminSidebar';
import { Services } from '@/services';
import { Prisma } from '@prisma/client';
import { AdminMealArtistSidebar } from './AdminMealArtistSidebar';
import { EmptySidebar } from './EmptySidebar';

export interface SidebarProps {
  toggled: boolean
  setToggled: (toggled: boolean) => void
  broken: boolean
  setBroken: (broken: boolean) => void
  onBreakPoint: (broken: boolean) => void
}


export function Sidebar(props: SidebarProps) {
  const [rendered, setRendered] = React.useState(false)
  const [userType, setUserType] = React.useState<Prisma.UserGetPayload<{}>['type'] | null>(null)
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
      setUserType(type)
      setUserRole(role)
    })()
    setRendered(true)
  }, [rendered])

  if (!userType) {
    console.log('userType', userType)
    return <EmptySidebar {...props} />
  }
  if (!userRole) {
    console.log('userRole', userRole)
    return <EmptySidebar {...props} />
  }
  if (userRole === 'GUEST') {
    console.log('userRole', userRole)
    return <EmptySidebar {...props} />
  }
  if ((userRole === 'MANAGER' || userRole === 'ADMINISTRATOR') && userType === 'MEAL_ARTIST') return <AdminMealArtistSidebar />
  if (userType === 'MEAL_ARTIST') return <MealArtistSidebar {...props} />
  return <AdminSidebar {...props} />

}
