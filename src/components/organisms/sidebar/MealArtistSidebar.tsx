'use client'
import React from 'react';
import { Sidebar as RPSidebar, Menu, MenuItem as RPMenuItem, SubMenu as RPSubMenu, menuClasses } from 'react-pro-sidebar';
import { colors } from '@/theme';
import { Image } from '@/components/atoms/image/Image';
import { usePathname, useSearchParams, useParams } from 'next/navigation'
import { useEffect } from 'react';
import { SidebarProps } from './Sidebar';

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

export function MealArtistSidebar(props: SidebarProps) {
  const [rendered, setRendered] = React.useState(false)
  useEffect(() => {
    setRendered(true)
  }, [])
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const params = useParams()

  if (!rendered) return null
  return (
    <RPSidebar
      style={{ border: 'none' }}
      backgroundColor={'#014D45'}
      onBackdropClick={() => props.setToggled(false)}
      toggled={props.toggled}
      customBreakPoint='800px'
      onBreakPoint={props.setBroken}
    >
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
          href={'/availability'}
          active={pathname === '/availability'}
          label="Your Availability"
        />
        <MenuItem
          href={'/my-orders'}
          active={pathname === '/my-orders'}
          label="Your Confirmed Orders"
        />
      </Menu>
    </RPSidebar>
  )
}
