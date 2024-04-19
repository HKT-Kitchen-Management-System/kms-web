import { SubmitMenuParams } from '@/components/organisms/createMenuModal/CreateMenuModal'
import { Services } from '@/services'
import { OrderWithMenuOptionsAndShifts, PossibleMeals } from '@/types'
import { Menu } from "@prisma/client"
import { useWindowSize } from "@uidotdev/usehooks"
import { useRouter } from 'next/navigation'
import React from 'react'
import { MenuListViewProps } from "./MenuListView"
import { useStyles } from './styles'

function sortMenus(menus: OrderWithMenuOptionsAndShifts['menuOptions'], order: OrderWithMenuOptionsAndShifts) {
  return menus.sort((a, b) => {
    const aPos = order.MenuOptionPositions.find((mp) => mp.menuId === a.id)
    const bPos = order.MenuOptionPositions.find((mp) => mp.menuId === b.id)
    if (!aPos || !bPos) {
      return 0
    }
    return aPos.position.localeCompare(bPos.position)
  })
}

export function useMenuListView(props: MenuListViewProps) {
  const [order, setOrder] = React.useState<OrderWithMenuOptionsAndShifts>(props.order)
  const [selectedMenus, setSelectedMenus] = React.useState<OrderWithMenuOptionsAndShifts['menuOptions']>(sortMenus(props.selectedMenus, props.order))
  const [selectedMenuIds, setSelectedMenuIds] = React.useState<number[]>(selectedMenus.map(menu => menu?.id))
  const [possibleMenus, setPossibleMenus] = React.useState<OrderWithMenuOptionsAndShifts['menuOptions']>(props.possibleMenus)
  const [editing, setEditing] = React.useState<boolean>(false)
  const [showCreateMealModal, setShowCreateMealModal] = React.useState<boolean>(false)
  const [loading, setLoading] = React.useState<boolean>(false)
  const ws = useWindowSize()
  const $styles = useStyles()
  const router = useRouter()

  function onSeePreviewClick() {
    router.push(`/orders/${order.id}/quote`)
  }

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
      const newOrder = await Services.Order.getById(order.id)
      if (!newOrder) return
      setOrder(newOrder)
      // remove dups
      const tmpMenus = sortMenus(newOrder.menuOptions, newOrder)
      const newMenus = []
      for (let menu of tmpMenus) {
        if (newMenus.find((m) => m.id === menu.id) == null) {
          newMenus.push(menu)
        }
      }
      setSelectedMenus(newMenus)
      const menus = order?.menuOptions ?? []
      const availableMealArtists = order?.shifts.filter((shift) => shift.request.status == 'APPROVED').map((shift) => shift.mealArtist)
      const possibleMenusRes = await Services.Menu.getPossibleMenus(availableMealArtists?.map(m => m.id) ?? [])
      const possibleMenus = possibleMenusRes.filter((menu) => menus.find((m) => m.id === menu.id) == null)
      const possibleMeals: Set<PossibleMeals> = new Set();
      if (availableMealArtists) {
        for (let mealArtist of availableMealArtists) {
          for (let meal of mealArtist.meals) {
            possibleMeals.add(meal)
          }
        }
      }
      setPossibleMenus(possibleMenus)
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
        const menu = await Services.Order.addNewMenuToOrder(params, order.id)
        const fullOrder: OrderWithMenuOptionsAndShifts | null = await Services.Order.getById(order.id)
        if (!fullOrder) return
        const fullMenu = fullOrder.menuOptions.find((m) => m.id === menu.id)
        if (!fullMenu) return
        const menus = fullOrder?.menuOptions
        setSelectedMenus(menus)
        setSelectedMenuIds(menus.map(m => m.id))
        setOrder(fullOrder)
        // if the new menu is not in the possible menus, add it
        if (!possibleMenus.find((m) => m.id === fullMenu.id)) {
          const newPossibleMenus = [...possibleMenus, fullMenu]
          setPossibleMenus(newPossibleMenus)
          console.log('added new menu to possible menus', possibleMenus)
        }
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

  return {
    order,
    selectedMenus,
    possibleMenus,
    editing,
    showCreateMealModal,
    loading,
    ws,
    $styles,
    handleMenuClick,
    handleButtonClick,
    handleCreateNewClick,
    handleSubmitMenu,
    handleUpdateMealPositions,
    setShowCreateMealModal,
    selectedMenuIds,
    setSelectedMenus,
    orderId: props.order.id,
    onSeePreviewClick,
  }

}
