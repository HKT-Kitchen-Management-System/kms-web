'use client'
import React from 'react';
import { Sidebar as RPSidebar, Menu, MenuItem as RPMenuItem, SubMenu as RPSubMenu, menuClasses } from 'react-pro-sidebar';
import { colors } from '@/theme';
import { Image } from '@/components/atoms/image/Image';
import { usePathname, useSearchParams, useParams } from 'next/navigation'
import { useEffect } from 'react';
import { currentUser } from '@clerk/nextjs';
import { User } from '@clerk/nextjs/server';
import { MealArtistSidebar } from './MealArtistSidebar';
import { AdminSidebar } from './AdminSidebar';
import { Services } from '@/services';
import { Prisma } from '@prisma/client';

export interface SidebarProps {
}

interface SubMenuProps {
  label: string
  children: React.ReactNode
  open: boolean
}

function SubMenu(props: SubMenuProps) {
  return (
    <RPSubMenu defaultOpen={props.open} label={props.label}>
      {props.children}
    </RPSubMenu>
  )
}

interface MenuItemProps {
  label: string
  active: boolean
  href?: string
}
function MenuItem(props: MenuItemProps) {
  return (
    <RPMenuItem
      href={props.href}
      active={props.active}
      rootStyles={props.active ? {
        boxShadow: `inset 10px 0 0 0 ${colors.teal};`,
        backgroundColor: 'transparent',
      } : {}}
      style={props.active ? {
        fontWeight: "bold",
        color: "#07A991"
      } : {}}
    >
      {props.label}
    </RPMenuItem>
  )
}

export function Sidebar(props: SidebarProps) {
  const [rendered, setRendered] = React.useState(false)
  const [userType, setUserType] = React.useState<Prisma.UserGetPayload<{}>['type'] | null>(null)
  useEffect(() => {
    (async () => {
      const type = await Services.User.getCurrentUserType()
      if (!type) {
        return
      }
      setUserType(type)
    })()
    setRendered(true)
  }, [])
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const params = useParams()

  if (!userType) return null
  if (userType === 'MEAL_ARTIST') return <MealArtistSidebar />
  return <AdminSidebar />

  if (!rendered) return null
  return (
    <RPSidebar style={{ border: 'none' }} backgroundColor={'#014D45'}>
      <div className=' w-full flex justify-center items-center py-5'>
        <Image alt='hkt logo' image='hktLogo' size='lg' />
      </div>
      <Menu
        menuItemStyles={{

          subMenuContent: {
          },
          button: {
            color: 'white',
            ":disabled": {
              boxShadow: `inset 10px 0 0 0 ${colors.teal};`,
              backgroundColor: 'transparent',
              text: 'white',

            },
            '&:hover': {
              boxShadow: `inset 10px 0 0 0 ${colors.teal};`,
              backgroundColor: 'transparent',
              text: 'white',
            },
          }
        }}
        rootStyles={{
          ['.' + menuClasses.subMenuContent]: {
            backgroundColor: colors.background,
            border: 'none'
          },
        }}
      >
        <MenuItem
          href={'/home'}
          active={pathname === '/home'}
          label="Home"
        />
        <SubMenu
          label='Order Management'
          open={true}
        >
          {
            params.orderId &&
            <SubMenu
              label='Orders'
              open={searchParams.get('filter') === 'new' || searchParams.get('filter') === 'active' || searchParams.get('filter') === 'completed'}
            >
              <MenuItem
                active={true}
                label={`ORD_${params.orderId}`}
              />
            </SubMenu>
          }
          <MenuItem
            href={'/orders?filter=new'}
            active={searchParams.get('filter') === 'new'}
            label="Order Proposals"
          />
          <MenuItem
            href={'/orders?filter=active'}
            active={searchParams.get('filter') === 'active'}
            label="Active Orders"
          />
          <MenuItem
            href={'/orders?filter=completed'}
            active={searchParams.get('filter') === 'completed'}
            label="Order History"
          />
        </SubMenu>
        <MenuItem
          href={'/mealArtists'}
          active={pathname === '/mealArtists'}
          label="Meal Artists"
        />
        <MenuItem
          href={'/meals'}
          active={pathname === '/meals'}
          label="Meals"
        />
        <MenuItem
          href={'/users'}
          active={pathname === '/users'}
          label="Account Management"
        />
      </Menu>
    </RPSidebar>
  )
}
