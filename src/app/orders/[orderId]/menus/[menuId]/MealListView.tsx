"use client"
import { Button } from '@/components/atoms/button'
import { Tabs } from '@/components/atoms/tabs'
import { Text } from "@/components/atoms/text"
import { QuotePreview } from '@/components/molecules/quotePreview'
import { SubmitMenuParams } from '@/components/organisms/createMenuModal/CreateMenuModal'
import { useWindowSize } from "@uidotdev/usehooks";
import { MenuWithItems, OrderWithMenuOptionsAndShifts, PossibleMeals } from '@/types'
import { Customer, Event } from "@prisma/client"
import { useRouter } from 'next/navigation'
import React from 'react'
import { useStyles } from './styles'
import { CreateMealModal } from '@/components/organisms/createMealModal'
import { MealList } from '@/components/organisms/mealList/MealList'
import { MenuPreview } from '@/components/molecules/menuPreview'
import { Services } from '@/services'
import { Image } from '@/components/atoms/image/Image'
import TextInput from '@/components/atoms/textinput/TextInput'
import NumberInput from '@/components/atoms/numberinput/NumberInput'

export interface MealListViewProps {
  order: OrderWithMenuOptionsAndShifts
  menu: MenuWithItems
  customer: Customer
  event: Event
  possibleMeals: PossibleMeals
}
export function MealListView(props: MealListViewProps) {
  const [, setValue] = React.useState<number>(0);
  const [menu, setMenu] = React.useState<MenuWithItems>(props.menu)
  const [selectedMealIds, setSelectedMealIds] = React.useState<number[]>(props.menu.items.map((item) => item.id))
  const [editing, setEditing] = React.useState<boolean>(false)
  const [showCreateMealModal, setShowCreateMealModal] = React.useState<boolean>(false)
  const [loading, setLoading] = React.useState<boolean>(false)
  const [meals, setMeals] = React.useState<MenuWithItems['items']>([...menu.items, ...props.possibleMeals].filter((meal, index, self) => self.findIndex((m) => m.id === meal.id) === index))
  const [menuName, setMenuName] = React.useState<string>(menu.name)
  const [menuDescription, setMenuDescription] = React.useState<string>(menu.description)
  const [menuPrice, setMenuPrice] = React.useState<number>(menu.price)

  const ws = useWindowSize()
  const $styles = useStyles()
  const router = useRouter()

  function handleChange(_event: React.SyntheticEvent, newValue: number) {
    setValue(newValue)
  }

  function handleMealClick(meal: MenuWithItems['items']['0']) {
    if (!editing) return
    const newSelectedMealIds = selectedMealIds
    if (!newSelectedMealIds.includes(meal.id)) newSelectedMealIds.push(meal.id)
    else newSelectedMealIds.splice(newSelectedMealIds.indexOf(meal.id), 1)
    setSelectedMealIds(newSelectedMealIds.filter((meal, index, self) => self.findIndex((m) => m === meal) === index))
  }

  function handleEditClick() { }
  function handleSaveClick() {
    (async () => {
      try {
        setLoading(true)
        const newMenu = { ...menu, items: meals.filter((meal) => selectedMealIds.includes(meal.id)) }
        setMenu(newMenu)
        await Services.Menu.updateMenu(newMenu)
        console.log(newMenu)
        setMenu(newMenu)
      } catch (error) { console.log(error) } finally { setLoading(false) }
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
  function handleSubmitMenu(_params: SubmitMenuParams) {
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

  if (!ws.width || !ws.height) return null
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
          <Text text={`ORD_${props.order.id} Menu Option: ${menu.name}`} variant="h4" />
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
                    <MenuPreview order={props.order} menu={menu} event={props.event} customer={props.customer} />
                  </div>,
                "Details":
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
                <Button onClick={handleButtonClick} text={editing ? 'Save' : "Add Or Remove Meals"} iconLeft={editing ? 'Save' : 'Edit'} />
              </div>
              <div style={$styles.editListHeader}>
                <Text text={'Details'} color={'snow'} variant="h5" />
              </div>
              <div style={$styles.listContainer}>
                <div className='w-full px-12 flex flex-col justify-center'>
                  <div className='flex justify-center w-full px-12 py-8'>
                    <Image fill alt='graphic' objectFit='cover' height={'150px'} width={'80%'} image='graphic6' />
                  </div>
                  <div className='flex flex-col justify-center w-full gap-4 mb-4'>
                    <TextInput fullWidth label="Name" value={menuName} setValue={setMenuName} variant="outlined" isValid={true} placeholder="Enter menu name." />
                    <TextInput fullWidth label="Description" value={menuDescription} setValue={setMenuDescription} variant="outlined" isValid={true} placeholder="Enter menu description." />
                    <TextInput fullWidth type='number' label="Price" value={`${menuPrice}`} setValue={(v) => setMenuPrice(parseFloat(v))} variant="outlined" isValid={true} placeholder="Enter menu price." />
                  </div>
                  <div>
                    <Text text={'Meals'} variant="h4" />
                  </div>
                </div>

                <MealList
                  setMeals={setMeals}
                  onCreateNewClick={handleCreateNewClick}
                  editing={editing}
                  selectedMealIds={selectedMealIds}
                  meals={meals}
                  onMealClick={handleMealClick}
                />
              </div>
            </div>
            <div style={$styles.quoteContainer}>
              <MenuPreview order={props.order} menu={menu} event={props.event} customer={props.customer} />
            </div>
          </div>
        }
        <div className='flex justify-center items-center my-8 w-1/2'>
          <Button fullWidth iconLeft='Save' text="Save" onClick={() => { }} />
        </div>

      </div>
    </>
  )
}
