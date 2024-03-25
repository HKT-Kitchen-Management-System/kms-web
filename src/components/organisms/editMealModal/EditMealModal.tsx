'use client'
import { Button } from "@/components/atoms/button";
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import { MealArtistListItem } from "@/components/molecules/mealAristListItem";
import { Modal } from "@/components/molecules/modal";
import { MenuWithItems } from "@/types";
import { Prisma } from "@prisma/client";
import { useWindowSize } from "@uidotdev/usehooks";
import React, { useEffect } from 'react';
export type SubmitMealParams = {
  name: string;
  description: string;
  quantity: number;
  selectedMealArtistIds: number[];
}
export interface EditMealModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: SubmitMealParams) => void
  loading: boolean
  meal: MenuWithItems['items']['0']
  mealArtists: Prisma.UserGetPayload<{ include: { meals: true } }>[]
}

function getMealArtistIds(mealArtists: Prisma.UserGetPayload<{ include: { meals: true } }>[] = [], meal: MenuWithItems['items']['0']): number[] {
  return mealArtists.filter((mealArtist) => mealArtist.meals.some((m) => m.id === meal.id)).map((mealArtist) => mealArtist.id) ?? []
}

export function EditMealModal(props: EditMealModalProps) {
  const [name, setName] = React.useState<string>(`${props.meal?.name}`)
  const [description, setDescription] = React.useState<string>(`${props.meal?.description}`)
  const [quantity, setQuantity] = React.useState<string>(props.meal?.quantity.toString() ?? '1')
  const [selectedMealArtistIds, setSelectedMealArtistIds] = React.useState<number[]>(getMealArtistIds(props.mealArtists, props.meal))
  const [search, setSearch] = React.useState<string>('')
  const ws = useWindowSize()

  useEffect(() => {
    setName(`${props.meal?.name}`)
    setDescription(`${props.meal?.description}`)
    setQuantity(props.meal?.quantity.toString() ?? '1')
    setSelectedMealArtistIds(getMealArtistIds(props.mealArtists, props.meal))
    setSearch('')
  }, [props.meal, props.mealArtists])

  function handleSubmit() {
    props.onSubmit({ name, description, quantity: parseInt(quantity), selectedMealArtistIds })
    setName('')
    setDescription('')
    setQuantity('1')
    setSelectedMealArtistIds([])
    setSearch('')
  }

  function onMealArtistClick(id: number) {
    setSelectedMealArtistIds((prev) => {
      if (prev.includes(id)) return prev.filter((mealArtistId) => mealArtistId !== id)
      return [...prev, id]
    })
  }


  if (!ws.width || !ws.height || !props.meal) return null
  return (
    <Modal
      open={props.open}
      setOpen={props.setOpen}
    >
      <div className="w-full flex flex-col items-center flex-4 h-full">
        <div className="flex justify-center">
          <Text text='Edit Meal' variant="h3" />
        </div>
        <div className={`${ws.width < 800 ? 'w-full' : 'w-1/2'} items-center flex flex-col gap-4 justify-center`}>
          <TextInput placeholder="Enter meal name" setValue={setName} value={name} variant="outlined" isValid={true} fullWidth label="Name" />
          <TextInput placeholder="Enter meal quantity" setValue={setQuantity} value={quantity} variant="outlined" isValid={true} fullWidth type="number" label="Quantity" />
          <TextInput variant="outlined" setValue={setDescription} placeholder="Enter meal description" value={description} isValid={true} multiline rows={3} fullWidth label="description" />
        </div>
        <div className={`flex flex-col pt-8 ${ws.width < 800 ? 'w-full' : 'w-1/2'} gap-2`}>
          <Text text='Meal Artists' variant="h5" />
          <TextInput placeholder="Search by name or specialty" setValue={setSearch} value={search} variant="outlined" isValid={true} fullWidth label="Search" />
        </div>
        <div className={`flex flex-col ${ws.width < 800 ? 'w-full' : 'w-1/2'} flex-1 overflow-scroll mt-4 rounded-2xl gap-2 p-2`}>
          {
            props.mealArtists &&
            props.mealArtists
              .filter(mealArtist => {
                if (!search) return true
                const name = `${mealArtist.firstName} ${mealArtist.lastName}`.toLowerCase()
                const speciality = `${mealArtist?.specialty}`.toLowerCase()
                const a = name.includes(search.toLowerCase())
                const b = speciality.includes(search.toLowerCase())
                if (a || b) return true
              })
              .map((mealArtist, index: number) =>
                <MealArtistListItem
                  key={`${mealArtist.id} ${index} ${mealArtist.id}`}
                  checked={selectedMealArtistIds.includes(mealArtist.id)}
                  editing={true}
                  mealArtist={mealArtist}
                  onClick={() => onMealArtistClick(mealArtist.id)}
                />
              )
          }
        </div>
        <div className={`${ws.width < 800 ? 'w-full' : 'w-1/2'} p-8 flex justify-center items-center`}>
          <Button loading={props.loading} text="Submit" fullWidth onClick={handleSubmit} />
        </div>
      </div>
    </Modal>
  )
}
