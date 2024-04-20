import { MealParams } from '@/components/organisms/mealModal';
import { Services } from '@/services';
import { MenuWithItems } from '@/types';
import { useWindowSize } from "@uidotdev/usehooks";
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { MealListViewProps } from './MealListView';
import { PossibleMeals } from '@/types';

function sortMeals(meals: MenuWithItems['items'], menu: MenuWithItems) {
  return meals.sort((a, b) => {
    const aPos = menu.MealPosition.find((mp) => mp.mealId === a.id)
    const bPos = menu.MealPosition.find((mp) => mp.mealId === b.id)
    if (!aPos || !bPos) return 0
    return aPos.position.localeCompare(bPos.position)
  })
}

export function useMealListView(props: MealListViewProps) {
  const mealsArray: PossibleMeals[] = Array.from(props.possibleMeals);
  const [menu, setMenu] = React.useState<MenuWithItems>(props.menu)
  const [selectedMealIds, setSelectedMealIds] = React.useState<number[]>(props.menu.items.map((item) => item.id))
  const [editing, setEditing] = React.useState<boolean>(false)
  const [loading, setLoading] = React.useState<boolean>(false)
  const [meals, setMeals] = React.useState<MenuWithItems['items']>([...sortMeals(menu.items, props.menu), ...mealsArray].filter((meal, index, self) => self.findIndex((m) => m.id === meal.id) === index))
  const [menuName, setMenuName] = React.useState<string>(menu.name)
  const [menuDescription, setMenuDescription] = React.useState<string>(menu.description)
  const [menuPrice, setMenuPrice] = React.useState<number>(menu.price)
  const [meal, setMeal] = React.useState<MenuWithItems['items']['0'] | null>(mealsArray[0])
  const [showEditMealModal, setShowEditMealModal] = React.useState<boolean>(false)
  const [menuItems, setMenuItems] = React.useState<MenuWithItems['items']>(menu.items)
  const ws = useWindowSize()
  const router = useRouter()

  useEffect(() => {
    const selectedMeals = meals.filter((meal) => selectedMealIds.includes(meal.id))
    setMenu(prev => ({ ...prev, items: [] }))
    setMenu(prev => ({ ...prev, items: [...selectedMeals] }))
    setMenuItems(selectedMeals)
  }, [meals, selectedMealIds])

  function handleMealClick(meal: MenuWithItems['items']['0']) {
    console.log("MEal", meal.name)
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


  function handleSubmitMeal(params: MealParams) {
    (async () => {
      try {
        setLoading(true)
        const newMeal = await Services.Meal.updateMeal(params, meal?.id)
        if (!newMeal) return
        await Services.User.getMealArtists()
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

  return {
    ws,
    menu,
    selectedMealIds,
    editing,
    loading,
    meals,
    menuName,
    menuDescription,
    menuPrice,
    meal,
    showEditMealModal,
    handleMealClick,
    handleEditClick,
    handleSaveClick,
    handleButtonClick,
    handleSubmitMeal,
    handleSubmitMenu,
    handleUpdateMealPositions,
    setMenu,
    setSelectedMealIds,
    setEditing,
    setLoading,
    setMeals,
    setMenuName,
    setMenuDescription,
    setMenuPrice,
    setMeal,
    setShowEditMealModal,
    menuItems,
  }
}
