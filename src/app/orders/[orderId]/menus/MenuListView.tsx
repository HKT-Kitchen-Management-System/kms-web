"use client"
import React from 'react'
import { Text } from "@/components/atoms/text"
import { Customer, Event, Menu, Order } from "@prisma/client"
import { useRouter } from 'next/navigation'
import { QuotePreview } from '@/components/molecules/quotePreview'
import { Tabs } from '@/components/atoms/tabs'
import { MenuList } from '@/components/organisms/menuList/MenuList'
import { useWindowSize } from '@/hooks'
import { useStyles } from './styles'
import { MenuWithItems } from '@/types'

export interface MenuListViewProps {
  order: Order
  menus: MenuWithItems[]
  customer: Customer
  event: Event
}
export function MenuListView(props: MenuListViewProps) {
  const [value, setValue] = React.useState<number>(0);
  const [layout, setLayout] = React.useState<'mobile' | 'desktop'>('mobile');
  const [selectedMenuIds, setSelectedMenuIds] = React.useState<number[]>([])
  const ws = useWindowSize({
    onResize: (w: number, h: number) => {
    }
  })
  const $styles = useStyles(ws)
  const router = useRouter()

  function handleChange(event: React.SyntheticEvent, newValue: number) {
    setValue(newValue)
  }
  function handleMenuClick(menu: Menu) {
    setSelectedMenuIds((prev) => {
      const index = prev.indexOf(menu.id)
      if (index === -1) {
        return [...prev, menu.id]
      }
      return prev.filter((id) => id !== menu.id)
    })
  }

  if (!props.order) return (<div>Order not found</div>)
  if (!props.menus) return (<div>Menus not found</div>)

  return (
    <div style={$styles.root}>
      <div style={$styles.titleContainer}>
        <Text text={`Selected Menus for order ${props.order.id}`} variant="h3" />
      </div>
      {
        ws.width < 1100 &&
        <div style={$styles.mobileLayout}>
          <Tabs
            labelSize="h3"
            textColor="snow"
            tabs={{
              "Preview":
                <div style={$styles.mobileQuoteContainer}>
                  <QuotePreview order={props.order} menus={props.menus.filter(menu => selectedMenuIds.includes(menu.id))} event={props.event} customer={props.customer} />
                </div>,
              "Edit":
                <MenuList selectedMenuIds={selectedMenuIds} menus={props.menus} onMenuClick={handleMenuClick} />,
            }}
          />
        </div>
      }

      {
        ws.width > 1099 &&
        <div style={$styles.desktopLayout}>
          <div style={$styles.listWrapper}>
            <div style={$styles.editListHeader}>
              <Text text={'Edit'} color={'snow'} variant="h4" />
            </div>
            <div style={$styles.listContainer}>
              <MenuList selectedMenuIds={selectedMenuIds} menus={props.menus} onMenuClick={handleMenuClick} />
            </div>
          </div>
          <div style={$styles.quoteContainer}>
            <QuotePreview order={props.order} menus={props.menus.filter(menu => selectedMenuIds.includes(menu.id)) ?? []} event={props.event} customer={props.customer} />
          </div>
        </div>
      }

    </div>
  )
}
