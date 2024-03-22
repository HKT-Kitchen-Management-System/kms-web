'use client'
import { Button } from "@/components/atoms/button";
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import { Modal } from "@/components/molecules/modal";
import { useWindowSize } from "@uidotdev/usehooks";
import { Meal, Prisma } from "@prisma/client";
import React, { useEffect } from 'react';
import { MenuWithItems } from "@/types";
import { MealArtistListItem } from "@/components/molecules/mealAristListItem";
export type SubmitMealParams = {
  name: string;
  description: string;
}
export interface EditMealModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: SubmitMealParams) => void
  loading: boolean
  meal: MenuWithItems['items']['0']
  mealArtists: Prisma.UserGetPayload<{ include: { meals: true } }>[]
}
export function EditMealModal(props: EditMealModalProps) {
  const [name, setName] = React.useState<string>(`${props.meal?.name}`)
  const [description, setDescription] = React.useState<string>(`${props.meal?.description}`)
  const [selectedMealArtists, setSelectedMealArtists] = React.useState<number[]>([])
  const [search, setSearch] = React.useState<string>('')
  const ws = useWindowSize()

  useEffect(() => {
    setName(`${props.meal?.name}`)
    setDescription(`${props.meal?.description}`)
    setSelectedMealArtists([])
    setSearch('')
  }, [props.meal])

  function handleSubmit() {
    props.onSubmit({ name, description })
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
          <TextInput variant="outlined" setValue={setDescription} placeholder="Enter meal description" value={description} isValid={true} multiline rows={3} fullWidth label="description" />
        </div>
        <div className={`flex flex-col pt-8 ${ws.width < 800 ? 'w-full' : 'w-1/2'} gap-2`}>
          <Text text='Meal Artists' variant="h5" />
          <TextInput placeholder="Search meal artists" setValue={setSearch} value={search} variant="outlined" isValid={true} fullWidth label="Search" />
        </div>
        <div className={`flex flex-col ${ws.width < 800 ? 'w-full' : 'w-1/2'} flex-1 overflow-scroll mt-4 rounded-2xl gap-2 p-2`}>
          {
            props.mealArtists &&
            props.mealArtists
              .map((mealArtist, index: number) =>
                <MealArtistListItem
                  key={`${mealArtist.id} ${index} ${mealArtist.id}`}
                  checked={mealArtist.meals.map(meal => meal.id).includes(props.meal?.id ?? -1)}
                  editing={true}
                  mealArtist={mealArtist}
                  onClick={() => { setSelectedMealArtists(prev => [...prev, mealArtist.id]) }}
                />
              )
          }
        </div>
        <div className={`${ws.width < 800 ? 'w-full' : 'w-1/2'} p-8`}>
          <Button loading={props.loading} text="Submit" fullWidth onClick={handleSubmit} />
        </div>
      </div>
    </Modal>
  )
}
