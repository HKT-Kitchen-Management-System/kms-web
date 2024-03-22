'use client'
import React from 'react';
import { Sidebar as RPSidebar, Menu, MenuItem as RPMenuItem, SubMenu as RPSubMenu, menuClasses } from 'react-pro-sidebar';
import { colors } from '@/theme';
import { Image } from '@/components/atoms/image/Image';
import Link from 'next/link';
import { usePathname, useSearchParams, useParams } from 'next/navigation'
import { useEffect } from 'react';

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
}
function MenuItem(props: MenuItemProps) {
  return (
    <RPMenuItem
      active={props.active}
      rootStyles={props.active ? {
        boxShadow: `inset 10px 0 0 0 ${colors.teal};`,
        backgroundColor: 'transparent',
      } : {}}
    >
      {props.label}
    </RPMenuItem>
  )
}

export function Sidebar(props: SidebarProps) {
  const [rendered, setRendered] = React.useState(false)
  useEffect(() => {
    setRendered(true)
  }, [])
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const params = useParams()
  console.log('searchParams', searchParams)
  console.log('pathname', pathname)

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
        <Link href={'/home'}>
          <MenuItem
            active={pathname === '/home'}
            label="Home"
          />
        </Link>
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
          <Link href={{ pathname: '/orders', query: { filter: 'new' } }}>
            <MenuItem
              active={searchParams.get('filter') === 'new'}
              label="Order Proposals"
            />
          </Link>
          <Link href={{ pathname: '/orders', query: { filter: 'active' } }}>
            <MenuItem
              active={searchParams.get('filter') === 'active'}
              label="Active Orders"
            />
          </Link>
          <Link href={{ pathname: '/orders', query: { filter: 'completed' } }}>
            <MenuItem
              active={searchParams.get('filter') === 'completed'}
              label="Order History"
            />
          </Link>
        </SubMenu>
        <Link href={{ pathname: '/mealArtists' }}>
          <MenuItem
            active={pathname === '/mealArtists'}
            label="Meal Artists"
          />
        </Link>
        <Link href={{ pathname: '/meals' }}>
          <MenuItem
            active={pathname === '/meals'}
            label="Meals"
          />
        </Link>
        <Link href={{ pathname: '/users' }}>
          <MenuItem
            active={pathname === '/users'}
            label="Account Management"
          />
        </Link>
      </Menu>
    </RPSidebar>
  )
}
