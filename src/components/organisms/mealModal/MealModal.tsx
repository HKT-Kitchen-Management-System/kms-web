'use client'
import { Button } from "@/components/atoms/button";
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import { Modal } from "@/components/molecules/modal";
import { Prisma, User } from "@prisma/client";
import { useWindowSize } from "@uidotdev/usehooks";
import React, { useEffect, useMemo } from 'react';
import { MealArtistTable } from "../mealArtistTable";
import { nanoid } from 'nanoid';
import { ImageInput } from "@/components/molecules/imageInput/ImageInput";
export type MealParams = {
  name: string;
  description: string;
  mealArtistIds: number[];
  picture?: string;
  quantity?: number
  origin?: string
}
export interface MealModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: MealParams) => void
  loading: boolean
  mealArtists: Prisma.UserGetPayload<{ include: { meals: true } }>[]
  name?: string
  description?: string
  selectedMealArtistIds?: number[]
  picture?: string
  quantity?: number
  origin?: string
  title: string
}
export function MealModal(props: MealModalProps) {
  const [name, setName] = React.useState<string>(props.name ?? '')
  const [origin, setOrigin] = React.useState<string>(props.origin ?? '')
  const [description, setDescription] = React.useState<string>(props.description ?? '')
  const [quantity, setQuantity] = React.useState<string>(props.quantity?.toString() ?? '1')
  const [selectedMealArtists, setSelectedMealArtists] = React.useState<User[]>(props.selectedMealArtistIds ? props.mealArtists.filter((ma) => props.selectedMealArtistIds?.includes(ma.id)) : [])
  const [image, setImage] = React.useState<string>(props.picture ?? '')
  const ws = useWindowSize()
  const noNewMealArtists = useMemo(() => {
    for (const mealArtist of props.mealArtists) {
      if (!selectedMealArtists.includes(mealArtist)) return false
    }
    return true
  }, [selectedMealArtists, props.mealArtists])

  useEffect(() => {
    setName(props.name ?? '')
    setDescription(props.description ?? '')
    setQuantity(props.quantity?.toString() ?? '1')
    setOrigin(props.origin ?? '')
    setImage(props.picture ?? '')
    setSelectedMealArtists(props.selectedMealArtistIds ? props.mealArtists.filter((ma) => props.selectedMealArtistIds?.includes(ma.id)) : [])
  }, [props.name, props.description, props.picture, props.quantity, props.origin, props.selectedMealArtistIds, props.mealArtists])

  function addMealArtist(user: User) {
    setSelectedMealArtists((prev) => {
      if (prev.includes(user)) return prev
      return [...prev, user]
    })
  }
  function removeMealArtist(user: User) {
    setSelectedMealArtists((prev) => {
      return prev.filter((ma) => ma.id !== user.id)
    })
  }

  function handleSubmit() {
    props.onSubmit({ name, description, mealArtistIds: selectedMealArtists.map((ma) => ma.id), picture: image, quantity: parseInt(quantity), origin })
  }

  if (!ws.width || !ws.height) {
    console.log('waiting for window size')
    return null
  }

  return (
    <Modal
      open={props.open}
      setOpen={props.setOpen}
    >
      <div className="w-full flex flex-col items-center flex-4 h-full">
        <div className="flex flex-col justify-center items-center">
          <Text text={props.title} variant="h3" />
          <ImageInput image={image} setImage={(img) => setImage(img)} id={nanoid()} />
        </div>
        <div className={`${ws.width < 800 ? 'w-full' : 'w-1/2'} items-center flex flex-col gap-4 justify-center`}>
          <TextInput placeholder="Enter meal name" setValue={setName} value={name} variant="outlined" isValid={name !== ''} fullWidth label="Name" />
          <TextInput placeholder="Enter meal quantity" setValue={setQuantity} value={quantity} variant="outlined" type="number" isValid={quantity !== ''} fullWidth label="Quantity" />
          <TextInput placeholder="Enter meal origin" setValue={setOrigin} value={origin} variant="outlined" isValid={origin !== ''} fullWidth label="Origin" />
          <TextInput variant="outlined" setValue={setDescription} placeholder="Enter meal description" value={description} isValid={true} multiline rows={3} fullWidth label="description" />
        </div>
        {selectedMealArtists.length > 0 && (<MealArtistTable title="Selected Meal Artists" disableSearch onRowClicked={removeMealArtist} users={selectedMealArtists as any} />)}
        {!noNewMealArtists && <MealArtistTable title="Add Meal Artists" onRowClicked={addMealArtist} users={props.mealArtists.filter((ma) => !selectedMealArtists.includes(ma)) as any} />}
        <div className={`${ws.width < 800 ? 'w-full' : 'w-1/2'} p-8`}>
          <Button disabled={name === '' || quantity === '' || origin === ''} loading={props.loading} text="Submit" fullWidth onClick={handleSubmit} />
        </div>
      </div>
    </Modal>
  )
}
