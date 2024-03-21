'use client'
import { Sidebar as RPSidebar, Menu, MenuItem as RPMenuItem, SubMenu as RPSubMenu } from 'react-pro-sidebar';
import { colors } from '@/theme';
import { Image } from '@/components/atoms/image/Image';

export interface SidebarProps {
}

interface SubMenuProps {
  label: string
  children: React.ReactNode
}

function SubMenu(props: SubMenuProps) {
  return (
    <RPSubMenu className='text-white bg-lightBackground hover:bg-background' label={props.label}>
      {props.children}
    </RPSubMenu>
  )
}

interface MenuItemProps {
  label: string
}
function MenuItem(props: MenuItemProps) {
  return (
    <RPMenuItem className='text-white bg-lightBackground hover:text-black'>
      {props.label}
    </RPMenuItem>
  )
}

export function Sidebar(props: SidebarProps) {
  return (
    <RPSidebar rootStyles={{ border: 'none' }} backgroundColor={colors.lightBackground}>
      <div className=' w-full flex justify-center items-center py-5'>
        <Image alt='hkt logo' image='hktLogo' size='lg' />
      </div>
      <Menu rootStyles={{ backgroundColor: colors.background, border: 'none' }}>
        <MenuItem label="Home" />
        <SubMenu label='Orders'>
          <MenuItem label="Active Orders" />
          <MenuItem label="Order History" />
        </SubMenu>
        <MenuItem label="Meal Artists" />
        <MenuItem label="Meals" />
        <MenuItem label="Account Managment" />
      </Menu>
    </RPSidebar>
  )
}
