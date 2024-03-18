"use client"
import React from 'react'
import { Text } from "@/components/atoms/text"
import { Customer, Event, Meal, Menu, Order, Prisma } from "@prisma/client"
import { useRouter } from 'next/navigation'
import { QuotePreview } from '@/components/molecules/quotePreview'
import { Tabs } from '@/components/atoms/tabs'
import { MenuList } from '@/components/organisms/menuList/MenuList'
import { useWindowSize } from '@/hooks'
import { useStyles } from './styles'
import { Button } from '@/components/atoms/button'
import { CreateMenuModal, SubmitMenuParams } from '@/components/organisms/createMenuModal/CreateMenuModal'
import { Services } from '@/services'
import { OrderWithMenuOptionsAndShifts, PossibleMeals } from '@/types'

export interface MenuListViewProps {
  order: OrderWithMenuOptionsAndShifts
  menus: OrderWithMenuOptionsAndShifts['menuOptions']
  customer: Customer
  event: Event
  possibleMeals: PossibleMeals
}
export function MenuListView(props: MenuListViewProps) {
  const [order, setOrder] = React.useState<OrderWithMenuOptionsAndShifts>(props.order)
  const [value, setValue] = React.useState<number>(0);
  const [layout, setLayout] = React.useState<'mobile' | 'desktop'>('mobile');
  const [menus, setMenus] = React.useState<OrderWithMenuOptionsAndShifts['menuOptions']>(props.menus)
  const [selectedMenuIds, setSelectedMenuIds] = React.useState<number[]>([])
  const [editing, setEditing] = React.useState<boolean>(false)
  const [showCreateMealModal, setShowCreateMealModal] = React.useState<boolean>(false)
  const [loading, setLoading] = React.useState<boolean>(false)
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

  function handleEditClick() { }
  function handleSaveClick() { }

  function handleButtonClick() {
    if (editing) {
      handleSaveClick()
      setEditing(false)
    }
    if (!editing) {
      handleEditClick()
      setEditing(true)
    }
  }

  function handleCreateNewClick() {
    setShowCreateMealModal(true)
  }
  function handleSubmitMenu(params: SubmitMenuParams) {
    (async () => {
      try {
        setLoading(true)
        const newOrder = await Services.Order.addMenuToOrder(params, order.id)
        console.log(newOrder)
        const fullOrder: OrderWithMenuOptionsAndShifts | null = await Services.Order.getById(order.id)
        if (!fullOrder) return
        const menus = fullOrder?.menuOptions
        console.log("New Menus", menus)
        setMenus(menus)
        console.log("fullOrder", fullOrder)
        setOrder(fullOrder)
        setShowCreateMealModal(false)

      } catch (error) { console.log(error) } finally { setLoading(false) }
    })()
  }

  console.log("Menus", menus)

  if (!props.order) return (<div>Order not found</div>)
  if (!props.menus || !menus) return (<div>Menus not found</div>)

  return (
    <>
      <CreateMenuModal
        meals={props.possibleMeals}
        open={showCreateMealModal}
        setOpen={setShowCreateMealModal}
        loading={loading}
        onSubmit={handleSubmitMenu}
      />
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
                    <QuotePreview order={props.order} menus={menus.filter(menu => selectedMenuIds.includes(menu.id))} event={props.event} customer={props.customer} />
                  </div>,
                "Edit":
                  <MenuList onCreateNewClick={handleCreateNewClick} editing={editing} selectedMenuIds={selectedMenuIds} menus={menus} onMenuClick={handleMenuClick} />,
              }}
            />
          </div>
        }

        {
          ws.width > 1099 &&
          <div style={$styles.desktopLayout}>
            <div style={$styles.listWrapper}>
              <div style={$styles.buttonOverlayContainer}>
                <Button onClick={handleButtonClick} text={editing ? 'Save' : "Edit Menu List"} iconLeft={editing ? 'Save' : 'Edit'} />
              </div>
              <div style={$styles.editListHeader}>
                <Text text={'Edit'} color={'snow'} variant="h4" />
              </div>
              <div style={$styles.listContainer}>
                <MenuList onCreateNewClick={handleCreateNewClick} editing={editing} selectedMenuIds={selectedMenuIds} menus={menus} onMenuClick={handleMenuClick} />
              </div>
            </div>
            <div style={$styles.quoteContainer}>
              <QuotePreview order={order} menus={menus.filter(menu => selectedMenuIds.includes(menu.id)) ?? []} event={props.event} customer={props.customer} />
            </div>
          </div>
        }

      </div>
    </>
  )
}
