"use client"
import { Button } from '@/components/atoms/button'
import { Tabs } from '@/components/atoms/tabs'
import { Text } from "@/components/atoms/text"
import { QuotePreview } from '@/components/molecules/quotePreview'
import { SubmitMenuParams } from '@/components/organisms/createMenuModal/CreateMenuModal'
import { useWindowSize } from '@/hooks'
import { MenuWithItems, OrderWithMenuOptionsAndShifts, PossibleMeals } from '@/types'
import { Customer, Event } from "@prisma/client"
import { useRouter } from 'next/navigation'
import React from 'react'
import { useStyles } from './styles'
import { CreateMealModal } from '@/components/organisms/createMealModal'
import { MealList } from '@/components/organisms/mealList/MealList'

export interface MealListViewProps {
  order: OrderWithMenuOptionsAndShifts
  menu: MenuWithItems
  customer: Customer
  event: Event
  possibleMeals: PossibleMeals
}
export function MealListView(props: MealListViewProps) {
  const [, setValue] = React.useState<number>(0);
  const [menu,] = React.useState<MenuWithItems>(props.menu)
  const [selectedMealIds, setSelectedMealIds] = React.useState<number[]>(props.menu.items.map((item) => item.id))
  const [editing, setEditing] = React.useState<boolean>(false)
  const [showCreateMealModal, setShowCreateMealModal] = React.useState<boolean>(false)
  const [loading, setLoading] = React.useState<boolean>(false)
  const [meals, setMeals] = React.useState<MenuWithItems['items']>([...menu.items, ...props.possibleMeals].filter((meal, index, self) => self.findIndex((m) => m.id === meal.id) === index))

  const ws = useWindowSize({
    onResize: (w: number, h: number) => {
    }
  })
  const $styles = useStyles(ws)
  const router = useRouter()

  function handleChange(event: React.SyntheticEvent, newValue: number) {
    setValue(newValue)
  }
  function handleMealClick(meal: MenuWithItems['items']['0']) {
    // setSelectedMealIds((prev) => {
    //   const index = prev.indexOf(menu?.id)
    //   if (index === -1) {
    //     return [...prev, menu?.id]
    //   }
    //   return prev.filter((id) => id !== menu?.id)
    // })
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
        // setLoading(true)
        // const newOrder = await Services.Order.addMenuToOrder(params, order.id)
        // console.log(newOrder)
        // const fullOrder: OrderWithMenuOptionsAndShifts | null = await Services.Order.getById(order.id)
        // if (!fullOrder) return
        // const menus = fullOrder?.menuOptions
        // console.log("New Menus", menus)
        // setMenus(menus)
        // console.log("fullOrder", fullOrder)
        // setOrder(fullOrder)
        // setShowCreateMealModal(false)

      } catch (error) { console.log(error) } finally { setLoading(false) }
    })()
  }

  if (!props.order) return (<div>Order not found</div>)
  if (!props.menu || !menu) return (<div>Menu not found</div>)

  if (!menu) return (<div>No menu found</div>)
  return (
    <>
      <CreateMealModal
        meals={props.possibleMeals}
        open={showCreateMealModal}
        setOpen={setShowCreateMealModal}
        loading={loading}
        onSubmit={handleSubmitMenu}
      />
      <div style={$styles.root}>
        <div style={$styles.titleContainer}>
          <Text text={`Menu #${menu.id}: ${menu.name}`} variant="h3" />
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
                    <QuotePreview order={props.order} menus={[menu]} event={props.event} customer={props.customer} />
                  </div>,
                "Edit":
                  <MealList
                    setMeals={setMeals}
                    onCreateNewClick={handleCreateNewClick}
                    editing={editing}
                    selectedMealIds={selectedMealIds}
                    meals={meals}
                    onMealClick={handleMealClick}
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
                <Button onClick={handleButtonClick} text={editing ? 'Save' : "Edit Menu List"} iconLeft={editing ? 'Save' : 'Edit'} />
              </div>
              <div style={$styles.editListHeader}>
                <Text text={'Edit'} color={'snow'} variant="h4" />
              </div>
              <div style={$styles.listContainer}>
                <MealList
                  setMeals={setMeals}
                  onCreateNewClick={handleCreateNewClick}
                  editing={editing}
                  selectedMealIds={selectedMealIds}
                  meals={meals.filter(meal => selectedMealIds.includes(meal.id))}
                  onMealClick={handleMealClick}
                />
              </div>
            </div>
            <div style={$styles.quoteContainer}>
              <QuotePreview order={props.order} menus={[menu]} event={props.event} customer={props.customer} />
            </div>
          </div>
        }

      </div>
    </>
  )
}
