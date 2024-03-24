"use client"
import { Button } from '@/components/atoms/button'
import { Tabs } from '@/components/atoms/tabs'
import { Text } from "@/components/atoms/text"
import { QuotePreview } from '@/components/molecules/quotePreview'
import { CreateMenuModal, SubmitMenuParams } from '@/components/organisms/createMenuModal/CreateMenuModal'
import { MenuList } from '@/components/organisms/menuList/MenuList'
import { useWindowSize } from "@uidotdev/usehooks";
import { Services } from '@/services'
import { OrderWithMenuOptionsAndShifts, PossibleMeals } from '@/types'
import { Customer, Event, Menu } from "@prisma/client"
import { useRouter } from 'next/navigation'
import React from 'react'
import { useStyles } from './styles'

function sortMenus(menus: OrderWithMenuOptionsAndShifts['menuOptions'], order: OrderWithMenuOptionsAndShifts) {
  console.log('sorting !!!!!!!!!!!!!!!!!!!!!!!', menus)
  return menus.sort((a, b) => {
    const aPos = order.MenuOptionPositions.find((mp) => mp.menuId === a.id)
    const bPos = order.MenuOptionPositions.find((mp) => mp.menuId === b.id)
    if (!aPos || !bPos) {
      console.log('no position', aPos, bPos)
      return 0
    }
    return aPos.position.localeCompare(bPos.position)
  })
}


export interface MenuListViewProps {
  order: OrderWithMenuOptionsAndShifts
  selectedMenus: OrderWithMenuOptionsAndShifts['menuOptions']
  possibleMenus: OrderWithMenuOptionsAndShifts['menuOptions']
  customer: Customer
  event: Event
  possibleMeals: PossibleMeals
}
export function MenuListView(props: MenuListViewProps) {
  const [order, setOrder] = React.useState<OrderWithMenuOptionsAndShifts>(props.order)
  const [selectedMenus, setSelectedMenus] = React.useState<OrderWithMenuOptionsAndShifts['menuOptions']>(sortMenus(props.selectedMenus, props.order))
  const [selectedMenuIds, setSelectedMenuIds] = React.useState<number[]>(selectedMenus.map(menu => menu?.id))
  const [possibleMenus, setPossibleMenus] = React.useState<OrderWithMenuOptionsAndShifts['menuOptions']>(props.possibleMenus)
  const [editing, setEditing] = React.useState<boolean>(false)
  const [showCreateMealModal, setShowCreateMealModal] = React.useState<boolean>(false)
  const [loading, setLoading] = React.useState<boolean>(false)

  console.log('possibleMenus', possibleMenus)

  const ws = useWindowSize()
  const $styles = useStyles()
  const router = useRouter()

  function handleMenuClick(menu: Menu) {
    if (!editing) {
      router.push(`/orders/${order.id}/menus/${menu.id}`)
      return
    }
    setSelectedMenuIds((prev) => {
      const index = prev.indexOf(menu?.id)
      if (index === -1) {
        return [...prev, menu?.id]
      }
      return prev.filter((id) => id !== menu?.id)
    })
  }

  function handleEditClick() { }

  function handleSaveClick() {
    (async () => {
      await Services.Order.updateOrderMenuOptions(selectedMenuIds, order.id)
    })()
  }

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
        await Services.Order.addMenuToOrder(params, order.id)
        const fullOrder: OrderWithMenuOptionsAndShifts | null = await Services.Order.getById(order.id)
        if (!fullOrder) return
        const menus = fullOrder?.menuOptions
        setSelectedMenus(menus)
        setOrder(fullOrder)
        setShowCreateMealModal(false)

      } catch (error) { console.log(error) } finally { setLoading(false) }
    })()
  }

  function handleUpdateMealPositions(menuId: number, between: (number | null)[]) {
    (async () => {
      const menu = props.selectedMenus.find((menu) => menu.id === menuId)
      const a = props.selectedMenus.find((menu) => menu.id === between[0])
      const b = props.selectedMenus.find((menu) => menu.id === between[1])
      console.log(`moving menu ${menu?.name} between ${a?.name} and ${b?.name}`)
      await Services.Order.moveMenuPosition(order.id, menuId, between)
    })()
  }

  if (!props.order) return (<div>Order not found</div>)
  if (!props.selectedMenus || !selectedMenus) return (<div>Menus not found</div>)

  if (!selectedMenus) return (<div>No menus found</div>)
  if (!ws.width || !ws.height) return null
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
                    <QuotePreview
                      order={props.order}
                      menus={selectedMenus.filter(menu => selectedMenuIds.includes(menu?.id))}
                      event={props.event} customer={props.customer}
                    />
                  </div>,
                "Menu Options":
                  <MenuList
                    updateMenuPositions={handleUpdateMealPositions}
                    possibleMenus={possibleMenus}
                    setMenus={setSelectedMenus}
                    onCreateNewClick={handleCreateNewClick}
                    editing={editing}
                    selectedMenuIds={selectedMenuIds}
                    menus={selectedMenus}
                    onMenuClick={handleMenuClick}
                  />,
              }}
            />
          </div>
        }

        {
          ws.width > 1099 &&
          <div style={$styles.desktopLayout}>
            <div style={$styles.listWrapper}>
              <div style={$styles.buttonOverlayContainer}>
                <Button onClick={handleButtonClick} text={editing ? 'Save' : "Add or Remove"} iconLeft={editing ? 'Save' : 'ListAltIcon'} />
              </div>
              <div style={$styles.editListHeader}>
                <Text text={'Menu Options'} color={'snow'} variant="h4" />
              </div>
              <div style={$styles.listContainer}>
                <MenuList
                  updateMenuPositions={handleUpdateMealPositions}
                  possibleMenus={possibleMenus}
                  setMenus={setSelectedMenus}
                  onCreateNewClick={handleCreateNewClick}
                  editing={editing}
                  selectedMenuIds={selectedMenuIds}
                  menus={selectedMenus}
                  onMenuClick={handleMenuClick}
                />
              </div>
            </div>
            <div style={$styles.quoteContainer}>
              <QuotePreview
                order={order}
                menus={selectedMenus.filter((menu) => selectedMenuIds.includes(menu?.id)) ?? []}
                event={props.event} customer={props.customer}
              />
            </div>
          </div>
        }

      </div>
    </>
  )
}
