"use client"
import { Button } from '@/components/atoms/button';
import { Image } from '@/components/atoms/image/Image';
import { Tabs } from '@/components/atoms/tabs';
import { Text } from "@/components/atoms/text";
import TextInput from '@/components/atoms/textinput/TextInput';
import { MenuPreview } from '@/components/molecules/menuPreview';
import { EditMealModal, SubmitMealParams } from '@/components/organisms/editMealModal';
import { MealList } from '@/components/organisms/mealList/MealList';
import { Services } from '@/services';
import { MenuWithItems, OrderWithMenuOptionsAndShifts, PossibleMeals } from '@/types';
import { Customer, Event, Prisma } from "@prisma/client";
import { useWindowSize } from "@uidotdev/usehooks";
import { useRouter } from 'next/navigation';
import React from 'react';
import { useStyles } from './styles';

export interface MealListViewProps {
  order: OrderWithMenuOptionsAndShifts
  menu: MenuWithItems
  customer: Customer
  event: Event
  possibleMeals: PossibleMeals
  mealArtists: Prisma.UserGetPayload<{ include: { meals: true } }>[]
}


function sortMeals(meals: MenuWithItems['items'], menu: MenuWithItems) {
  return meals.sort((a, b) => {
    const aPos = menu.MealPosition.find((mp) => mp.mealId === a.id)
    const bPos = menu.MealPosition.find((mp) => mp.mealId === b.id)
    if (!aPos || !bPos) return 0
    return aPos.position.localeCompare(bPos.position)
  })
}

export function MealListView(props: MealListViewProps) {
  const [, setValue] = React.useState<number>(0);
  const [menu, setMenu] = React.useState<MenuWithItems>(props.menu)
  const [selectedMealIds, setSelectedMealIds] = React.useState<number[]>(props.menu.items.map((item) => item.id))
  const [editing, setEditing] = React.useState<boolean>(false)
  const [loading, setLoading] = React.useState<boolean>(false)
  const [meals, setMeals] = React.useState<MenuWithItems['items']>([...sortMeals(menu.items, props.menu), ...props.possibleMeals].filter((meal, index, self) => self.findIndex((m) => m.id === meal.id) === index))
  const [menuName, setMenuName] = React.useState<string>(menu.name)
  const [menuDescription, setMenuDescription] = React.useState<string>(menu.description)
  const [menuPrice, setMenuPrice] = React.useState<number>(menu.price)
  const [meal, setMeal] = React.useState<MenuWithItems['items']['0'] | null>(props.possibleMeals[0])
  const [showEditMealModal, setShowEditMealModal] = React.useState<boolean>(false)
  const [mealArtists, setMealArtists] = React.useState(props.mealArtists)

  const ws = useWindowSize()
  const $styles = useStyles()
  const router = useRouter()

  function handleChange(_event: React.SyntheticEvent, newValue: number) {
    setValue(newValue)
  }

  function handleMealClick(meal: MenuWithItems['items']['0']) {
    if (!editing) {
      setMeal(meal)
      setShowEditMealModal(true)
      return
    }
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


  function handleSubmitMeal(params: SubmitMealParams) {
    (async () => {
      try {
        setLoading(true)
        const newMeal = await Services.Meal.updateMeal(params, meal?.id)
        const newMealArtists = await Services.User.getMealArtists()
        setMealArtists(newMealArtists ?? [])
        setShowEditMealModal(false)
        setMeals([...meals.filter((m) => m.id !== meal?.id), { ...newMeal }])
      } catch (error) { console.log(error) } finally { setLoading(false) }
    })()
  }

  function handleSubmitMenu() {
    (async () => {
      try {
        setLoading(true)
        const newMenu = { ...menu, name: menuName, description: menuDescription, price: menuPrice }
        await Services.Menu.updateMenu(newMenu)
        setMenuName(newMenu.name)
        setMenuDescription(newMenu.description)
        setMenuPrice(newMenu.price)
        setEditing(false)
        setMenu(newMenu)
        router.push(`/orders/${props.order.id}/menus`)
      } catch (error) { console.log(error) } finally { setLoading(false) }
    })()
  }

  function handleUpdateMealPositions(mealId: number, between: (number | null)[]) {
    (async () => {
      const meal = meals.find((menu) => menu.id === mealId)
      const a = meals.find((menu) => menu.id === between[0])
      const b = meals.find((menu) => menu.id === between[1])
      console.log(`moving menu ${meal?.name} between ${a?.name} and ${b?.name}`)
      await Services.Menu.moveMealPosition(menu.id, mealId, between)
    })()
  }

  if (!ws.width || !ws.height) return null
  if (!props.order) return (<div>Order not found</div>)
  if (!props.menu || !menu) return (<div>Menu not found</div>)

  if (!menu) return (<div>No menu found</div>)
  return (
    <>
      {
        meal &&
        <EditMealModal
          meal={meal}
          mealArtists={props.mealArtists}
          open={showEditMealModal}
          setOpen={setShowEditMealModal}
          loading={loading}
          onSubmit={handleSubmitMeal}
        />
      }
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
                    menu={menu}
                    updateMealPositions={handleUpdateMealPositions}
                    setMeals={setMeals}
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
                  menu={menu}
                  updateMealPositions={handleUpdateMealPositions}
                  setMeals={setMeals}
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
          <Button fullWidth iconLeft='Save' text="Save" onClick={handleSubmitMenu} />
        </div>

      </div>
    </>
  )
}
