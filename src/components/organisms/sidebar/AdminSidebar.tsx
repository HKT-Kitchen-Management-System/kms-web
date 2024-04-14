'use client'
import React from 'react';
import { Sidebar as RPSidebar, Menu, MenuItem as RPMenuItem, SubMenu as RPSubMenu, menuClasses } from 'react-pro-sidebar';
import { colors } from '@/theme';
import { Image } from '@/components/atoms/image/Image';
import { usePathname, useSearchParams, useParams } from 'next/navigation'
import { useEffect } from 'react';
import { SidebarProps } from './Sidebar';
import { SubMenu } from './SubMenu';
import { MenuItem } from './MenuItem';



export function AdminSidebar(props: SidebarProps) {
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
      onBackdropClick={() => props.setToggled(false)}
      backgroundColor={'#014D45'}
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
          href={'/meals'}
          active={pathname === '/meals'}
          label="Meals"
        />
        <SubMenu
          label='User Management'
          open={true}
        >
          <MenuItem
            href={'/users'}
            active={pathname === '/users'}
            label="Active Users"
          />
          <MenuItem
            href={'/users//disabled-users'}
            active={pathname === '/users/disabled-users'}
            label="Disabled Users"
          />
          <MenuItem
            href={'/users/meal-artists'}
            active={pathname === '/users/meal-artists'}
            label="Meal Artists"
          />
          <MenuItem
            href={'/users/unregistered'}
            active={pathname === '/users/unregistered'}
            label="Unregistered Users"
          />
        </SubMenu>
      </Menu>
    </RPSidebar>
  )
}
