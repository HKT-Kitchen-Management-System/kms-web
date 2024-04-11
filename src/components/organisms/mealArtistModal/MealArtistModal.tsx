'use client'
import { z } from 'zod'
import { isValidPhoneNumber, parsePhoneNumber } from "libphonenumber-js";
import { Button } from "@/components/atoms/button";
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import { ImageInput } from "@/components/molecules/imageInput/ImageInput";
import { Modal } from "@/components/molecules/modal";
import { Prisma } from "@prisma/client";
import { useWindowSize } from "@uidotdev/usehooks";
import { nanoid } from 'nanoid';
import React, { useMemo } from 'react';
import { MealTable } from "../mealTable";
export type MealArtistParams = {
  description: string;
  mealIds: number[];
  picture?: string;
  firstName: string;
  lastName: string;
  specialty: string;
  email: string;
  phone: string;
}
export interface MealArtistModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: MealArtistParams) => void
  loading: boolean
  meals: Prisma.MealGetPayload<{ include: { mealArtists: true } }>[]
  selectedMealIds?: number[]
  picture?: string
  title: string
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  specialty?: string
}


// let phone: string | undefined = undefined
// if (isValidPhoneNumber(`${clerkPhone?.phoneNumber}`)) {
//   const parsedPhone = parsePhoneNumber(`${clerkPhone?.phoneNumber}`, 'AU')
//   if (parsedPhone) {
//     phone = parsedPhone.formatInternational()
//   }
// }
export function MealArtistModal(props: MealArtistModalProps) {
  const [firstName, setFirstName] = React.useState<string>(props.firstName ?? '')
  const [lastName, setLastName] = React.useState<string>(props.lastName ?? '')
  const [email, setEmail] = React.useState<string>(props.email ?? '')
  const [phone, setPhone] = React.useState<string>(props.phone ?? '')
  const [selectedMeals, setSelectedMeals] = React.useState<Prisma.MealGetPayload<{ include: { mealArtists: true } }>[]>(props.selectedMealIds ? props.meals.filter((m) => props.selectedMealIds?.includes(m.id)) : [])
  const [specialty, setSpecialty] = React.useState<string>(props.specialty ?? '')
  const [image, setImage] = React.useState<string>(props.picture ?? '')
  const ws = useWindowSize()
  const formattedPhone = useMemo(() => {
    try {
      if (phone.length === 0) return ''
      return phone.length === 0 ? '' : parsePhoneNumber(phone, 'AU')?.formatInternational()
    } catch (e) {
      return phone
    }
  }, [phone])

  const isValidPhone: boolean = useMemo(() => {
    try {

      return isValidPhoneNumber(formattedPhone)
    } catch (e) {
      return false
    }
  }, [formattedPhone])
  const isEmailValid = useMemo(() => {
    return email.length === 0 || !z.string().email().safeParse(email).success
  }, [email])
  const noNewMealArtists = useMemo(() => {
    for (const mealArtist of props.meals) {
      if (!selectedMeals.includes(mealArtist)) return false
    }
    return true
  }, [selectedMeals, props.meals])

  function addMeal(meal: Prisma.MealGetPayload<{ include: { mealArtists: true } }>) {
    setSelectedMeals((prev) => {
      if (prev.includes(meal)) return prev
      return [...prev, meal]
    })
  }
  function removeMeal(meal: Prisma.MealGetPayload<{ include: { mealArtists: true } }>) {
    setSelectedMeals((prev) => {
      return prev.filter((ma) => ma.id !== meal.id)
    })
  }

  function handleSubmit() {
    props.onSubmit({ firstName, lastName, email, phone: formattedPhone, specialty: specialty ?? '', mealIds: selectedMeals.map((m) => m.id), description: '', picture: image })
  }

  if (!ws.width || !ws.height) {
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
          <TextInput placeholder="Enter first name" setValue={setFirstName} value={firstName} variant="outlined" isValid={firstName !== ''} fullWidth label="First Name" />
          <TextInput placeholder="Enter last name" setValue={setLastName} value={lastName} variant="outlined" isValid={true} fullWidth label="Last Name" />
          <TextInput placeholder="Enter email" setValue={setEmail} value={email} variant="outlined" isValid={!isEmailValid} fullWidth label="Email" />
          <TextInput placeholder="Enter phone" setValue={setPhone} value={formattedPhone} variant="outlined" isValid={isValidPhone} fullWidth label="Phone" />
          <TextInput placeholder="Enter specialty" setValue={setSpecialty} value={specialty} variant="outlined" isValid={true} fullWidth label="Specialty" />
        </div>
        {selectedMeals.length > 0 && (
          <MealTable
            title="Selected Meals"
            disableSearch
            onRowClicked={removeMeal}
            meals={selectedMeals as any}
          />
        )}
        {!noNewMealArtists && <MealTable title="Add Meals" onRowClicked={addMeal} meals={props.meals.filter((t) => !selectedMeals.includes(t)) as any} />}
        <div className={`${ws.width < 800 ? 'w-full' : 'w-1/2'} p-8`}>
          <Button disabled={isEmailValid || !isValidPhone || firstName === ''} loading={props.loading} text="Submit" fullWidth onClick={handleSubmit} />
        </div>
      </div>
    </Modal>
  )
}
