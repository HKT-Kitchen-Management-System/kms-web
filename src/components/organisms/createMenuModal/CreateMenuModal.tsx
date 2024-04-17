'use client'
import { Button } from "@/components/atoms/button";
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import { MealListItem } from "@/components/molecules/mealListItem";
import { Modal } from "@/components/molecules/modal";
import { PossibleMeals } from "@/types";
import { useWindowSize } from "@uidotdev/usehooks";
import React, { useEffect } from 'react';
export type SubmitMenuParams = {
  name: string;
  description: string;
  mealIds: number[];
}
export interface CreateMenuModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: SubmitMenuParams) => void
  loading: boolean
  meals: Set<PossibleMeals>
}
export function CreateMenuModal(props: CreateMenuModalProps) {
  const [name, setName] = React.useState<string>('')
  const [description, setDescription] = React.useState<string>('')
  const [selectedMeals, setSelectedMeals] = React.useState<number[]>([])
  const [search, setSearch] = React.useState<string>('')
  const ws = useWindowSize()

  useEffect(() => {
    if (!props.open) return
    setName('')
    setDescription('')
    setSelectedMeals([])
    setSearch('')
  }, [props.open])

  function handleSubmit() {
    props.onSubmit({ name, description, mealIds: selectedMeals })
  }
  const mealsArray: PossibleMeals[] = Array.from(props.meals);

  if (!ws.width || !ws.height) return null
  return (
    <Modal
      open={props.open}
      setOpen={props.setOpen}
    >
      <div className="w-full flex flex-col items-center flex-4 h-full">
        <div className="flex justify-center">
          <Text text='Add New Menu' variant="h3" />
        </div>
        <div className={`${ws.width < 800 ? 'w-full' : 'w-1/2'} items-center flex flex-col gap-4 justify-center`}>
          <TextInput isValid={name !== ''} placeholder="Enter menu name" setValue={setName} value={name} variant="outlined" fullWidth label="Name" />
          <TextInput isValid={true} variant="outlined" setValue={setDescription} placeholder="Enter menu description" value={description} multiline rows={3} fullWidth label="description" />
        </div>
        <div className={`flex flex-col pt-8 ${ws.width < 800 ? 'w-full' : 'w-1/2'} gap-2`}>
        <hr className={`flex flex-col pt-8 gap-2`} />
          <Text text='Add Meal to Menu' variant="h5" />
          <Text text='Available Meals' variant="h6" />
          <TextInput placeholder="Search meals" setValue={setSearch} value={search} variant="outlined" isValid={true} fullWidth label="Search" />
        </div>
        <div className={`flex flex-col ${ws.width < 800 ? 'w-full' : 'w-1/2'} flex-1 overflow-scroll mt-4 rounded-2xl gap-2 p-2`}>
          {
            props.meals
            &&
            mealsArray
              .filter((meal: PossibleMeals) => meal.name.toLowerCase().includes(search.toLowerCase()) || meal.description.toLowerCase().includes(search.toLowerCase()))
              .map((meal: PossibleMeals, index: number) => (
                <MealListItem
                  key={`${meal.id} ${index} ${meal.name}`}
                  checked={selectedMeals.includes(meal.id)}
                  editing={true}
                  meal={meal}
                  onClick={() => { setSelectedMeals(prev => [...prev, meal.id]) }}
                />
              ))
          }
        </div>
        <div className={`${ws.width < 800 ? 'w-full' : 'w-1/2'} p-8`}>
          <Button disabled={name === ''} loading={props.loading} text="Submit" fullWidth onClick={handleSubmit} />
        </div>
      </div>
    </Modal>
  )
}
