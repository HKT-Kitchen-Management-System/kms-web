'use client'
import { Button } from "@/components/atoms/button";
import { Image } from "@/components/atoms/image/Image";
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import { MealList } from "@/components/organisms/mealList/MealList";
import { MenuWithItems } from "@/types";
import React from 'react';
import { useRouter } from 'next/navigation';
import { useStyles } from "./styles";
import { Services } from "@/services";
import { ConfirmationModal } from '@/components/organisms/confirmationModal';

export interface MenuDetailsProps {
  menu: MenuWithItems,
  handleUpdateMealPositions: (mealId: number, between: (number | null)[]) => void,
  setMeals: (meals: MenuWithItems['items']) => void,
  editing: boolean,
  selectedMealIds: any
  meals: MenuWithItems['items']
  handleMealClick: (meal: MenuWithItems['items']['0']) => void
  handleButtonClick: () => void
  menuName: string
  setMenuName: (name: string) => void
  setMenuDescription: (description: string) => void
  menuDescription: string
  menuPrice: number
  setMenuPrice: (price: number) => void
  setMenu: (menu: MenuWithItems) => void
}


export function MenuDetails(props: MenuDetailsProps) {
  const router = useRouter()
  const [showConfirmDelete, setShowConfirmDelete] = React.useState<boolean>(false)
  async function deleteMenu(menuId: number) {
    await Services.Menu.deleteMenu(menuId)
    router.back()
    router.refresh()
  }
  const $styles = useStyles()
  return (
    <div style={$styles.listWrapper}>
      <div style={$styles.editListHeader}>
        <Text text={'Details'} color={'snow'} variant="h5" />
      </div>
      <div style={$styles.listContainer}>
        <div className='w-full px-12 flex flex-col justify-center'>
          <div className='flex justify-center w-full items-center px-12 py-8'>
            <Image fill alt='graphic' objectFit='cover' height={'150px'} width={'80%'} image='graphic6' />
          </div>
          <div className='flex flex-col justify-center w-full gap-4 mb-4'>
            <TextInput fullWidth label="Name" value={props.menuName} setValue={props.setMenuName} variant="outlined" isValid={props.menuName !== ''} placeholder="Enter menu name." />
            <TextInput fullWidth label="Description" value={props.menuDescription} setValue={props.setMenuDescription} variant="outlined" isValid={true} placeholder="Enter menu description." />
            <TextInput fullWidth type='number' label="Price" value={`${props.menuPrice}`} setValue={(v) => props.setMenuPrice(parseFloat(v))} variant="outlined" isValid={true} placeholder="Enter menu price." />
          </div>
          <div>
            <Text text={'Meals'} variant="h4" />
          </div>
        </div>
        <MealList
          menu={props.menu}
          updateMealPositions={props.handleUpdateMealPositions}
          setMeals={props.setMeals}
          setMenu={props.setMenu}
          editing={props.editing}
          selectedMealIds={props.selectedMealIds}
          meals={props.meals}
          onMealClick={props.handleMealClick}
        />
        <div style={$styles.buttonOverlayContainer}>
          <Button onClick={props.handleButtonClick} text={props.editing ? 'Save' : "Add Or Remove Meals"} iconLeft={props.editing ? 'Save' : 'Edit'} />
          {props.editing ? 'Save' && <div></div> : <div className='flex justify-center'><Button type="danger" onClick={() => setShowConfirmDelete(true)} text="Delete" /></div>}
        </div>
      </div>
      <ConfirmationModal
        open={showConfirmDelete}
        setOpen={setShowConfirmDelete}
        prompt="Are you sure you want to delete this menu"

        actions={[{ text: 'Yes', onClick: () => { deleteMenu(props.menu.id) }, type: 'danger' }, { text: 'No', type: 'secondary', onClick: () => { setShowConfirmDelete(false) } }]}
      />
    </div>
  )
}
