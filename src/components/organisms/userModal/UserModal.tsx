'use client'
import { z } from 'zod'
import { isValidPhoneNumber, parsePhoneNumber } from "libphonenumber-js";
import { Button } from "@/components/atoms/button";
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import { Modal } from "@/components/molecules/modal";
import { useWindowSize } from "@uidotdev/usehooks";
import React, { useMemo } from 'react';
import { ConfirmationModal } from '../confirmationModal';
export type UserParams = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}
export interface UserModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: UserParams) => void
  loading: boolean
  title: string
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  onDelete?: () => void
}


// let phone: string | undefined = undefined
// if (isValidPhoneNumber(`${clerkPhone?.phoneNumber}`)) {
//   const parsedPhone = parsePhoneNumber(`${clerkPhone?.phoneNumber}`, 'AU')
//   if (parsedPhone) {
//     phone = parsedPhone.formatInternational()
//   }
// }
export function UserModal(props: UserModalProps) {
  const [firstName, setFirstName] = React.useState<string>(props.firstName ?? '')
  const [lastName, setLastName] = React.useState<string>(props.lastName ?? '')
  const [email, setEmail] = React.useState<string>(props.email ?? '')
  const [phone, setPhone] = React.useState<string>(props.phone ?? '')
  const [showConfirmDelete, setShowConfirmDelete] = React.useState<boolean>(false)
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

  function handleSubmit() {
    props.onSubmit({ firstName, lastName, email, phone: formattedPhone })
  }

  if (!ws.width || !ws.height) {
    console.log('waiting for window size')
    return null
  }

  function handleDelete() {
    if (!props.onDelete) return
    props.onDelete()
    setShowConfirmDelete(false)
  }

  return (
    <Modal
      open={props.open}
      setOpen={props.setOpen}
    >
      <div className="w-full flex flex-col items-center flex-4 h-full">
        <div className="flex flex-col justify-center items-center">
          <Text text={props.title} variant="h3" />
        </div>
        <div className={`${ws.width < 800 ? 'w-full' : 'w-1/2'} items-center flex flex-col gap-4 justify-center`}>
          <TextInput placeholder="Enter first name" setValue={setFirstName} value={firstName} variant="outlined" isValid={firstName !== ''} fullWidth label="First Name" />
          <TextInput placeholder="Enter last name" setValue={setLastName} value={lastName} variant="outlined" isValid={true} fullWidth label="Last Name" />
          <TextInput placeholder="Enter email" setValue={setEmail} value={email} variant="outlined" isValid={!isEmailValid} fullWidth label="Email" />
          <TextInput placeholder="Enter phone" setValue={setPhone} value={formattedPhone} variant="outlined" isValid={isValidPhone} fullWidth label="Phone" />
        </div>
        <div className={`${ws.width < 800 ? 'w-full' : 'w-1/2'} p-8 flex flex-col gap-8`}>
          <Button disabled={firstName === '' || isEmailValid || isValidPhone} loading={props.loading} text="Submit" fullWidth onClick={handleSubmit} />
          {props.onDelete && <Button type='danger' disabled={firstName === '' || isEmailValid || isValidPhone} loading={props.loading} text="Delete" fullWidth onClick={() => setShowConfirmDelete(true)} />}
        </div>
      </div>
      <ConfirmationModal
        open={showConfirmDelete}
        setOpen={setShowConfirmDelete}
        prompt="Are you sure you want to delete this user?"
        actions={[{ text: 'Yes', onClick: () => { handleDelete() }, type: 'danger' }, { text: 'No', type: 'secondary', onClick: () => { setShowConfirmDelete(false) } }]}
      />
    </Modal>
  )
}
