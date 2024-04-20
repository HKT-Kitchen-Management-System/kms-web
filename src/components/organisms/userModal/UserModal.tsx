'use client'
import { z } from 'zod'
import { isValidPhoneNumber, parsePhoneNumber } from "libphonenumber-js";
import { Button } from "@/components/atoms/button";
import { Text } from "@/components/atoms/text";
import TextInput from "@/components/atoms/textinput/TextInput";
import { Modal } from "@/components/molecules/modal";
import { useWindowSize } from "@uidotdev/usehooks";
import React, { useEffect, useMemo } from 'react';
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
  isCurrentUser: boolean
  onDelete?: () => void
  onDisable?: () => void
  onEnable?: () => void
  active: boolean
  hasActiveShifts?: boolean
}

export function UserModal(props: UserModalProps) {
  const [firstName, setFirstName] = React.useState<string>(props.firstName ?? '')
  const [lastName, setLastName] = React.useState<string>(props.lastName ?? '')
  const [email, setEmail] = React.useState<string>(props.email ?? '')
  const [phone, setPhone] = React.useState<string>(props.phone ?? '')
  const [showConfirmDelete, setShowConfirmDelete] = React.useState<boolean>(false)
  const [showConfirmDisable, setShowConfirmDisable] = React.useState<boolean>(false)
  const [showConfirmEnable, setShowConfirmEnable] = React.useState<boolean>(false)
  const ws = useWindowSize()

  useEffect(() => {
    setFirstName(props.firstName ?? '')
    setLastName(props.lastName ?? '')
    setEmail(props.email ?? '')
    setPhone(props.phone ?? '')
  }, [props.firstName, props.lastName, props.email, props.phone])

  const canDelete = useMemo(() => {
    if (props.hasActiveShifts) return false
    if (!props.active) return false
    if (props.isCurrentUser) return false
    if (!props.onDelete) return false
    return true
  }, [props.onDelete, props.isCurrentUser, props.active, props.hasActiveShifts])

  const canDisable = useMemo(() => {
    if (props.hasActiveShifts) return true
    if (!props.active) return false
    if (props.isCurrentUser) return false
    if (!props.onDisable) return false
    return true
  }, [props.onDisable, props.isCurrentUser, props.active, props.hasActiveShifts])

  const canEnable = useMemo(() => {
    if (props.active) return false
    if (props.isCurrentUser) return false
    if (!props.onDisable) return false
    return true
  }, [props.onDisable, props.isCurrentUser, props.active])

  const canEdit = useMemo(() => {
    if (!props.active) return false
    return true
  }, [props.active])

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
    return email.length !== 0 || !z.string().email().safeParse(email).success
  }, [email])

  function handleSubmit() {
    props.onSubmit({ firstName, lastName, email, phone: formattedPhone })
  }

  if (!ws.width || !ws.height) {
    console.log('waiting for window size')
    return null
  }

  function handleDisable() {
    if (!props.onDisable) return
    props.onDisable()
    setShowConfirmDisable(false)
  }

  function handleDelete() {
    if (!props.onDelete) return
    props.onDelete()
    setShowConfirmDelete(false)
  }

  function handleEnable() {
    if (!props.onEnable) return
    props.onEnable()
    setShowConfirmEnable(false)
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
          <TextInput disabled={!canEdit} placeholder="Enter first name" setValue={setFirstName} value={firstName} variant="outlined" isValid={firstName !== ''} fullWidth label="First Name" />
          <TextInput disabled={!canEdit} placeholder="Enter last name" setValue={setLastName} value={lastName} variant="outlined" isValid={lastName !== ''} fullWidth label="Last Name" />
          <TextInput disabled={!canEdit} placeholder="Enter email" setValue={setEmail} value={email} variant="outlined" isValid={isEmailValid} fullWidth label="Email" />
          <TextInput disabled={!canEdit} placeholder="Enter phone" setValue={setPhone} value={formattedPhone} variant="outlined" isValid={isValidPhone} fullWidth label="Phone" />
        </div>
        <div className={`${ws.width < 800 ? 'w-full' : 'w-1/2'} p-8 flex flex-col gap-8`}>
          {canEdit && <Button disabled={firstName === '' || !isEmailValid || !isValidPhone} loading={props.loading} text="Submit" fullWidth onClick={handleSubmit} />}
          {canDelete && <Button type='danger' loading={props.loading} text="Delete Account" fullWidth onClick={() => setShowConfirmDelete(true)} />}
          {canDisable && <Button type='warning' loading={props.loading} text="Disable Account" fullWidth onClick={() => setShowConfirmDisable(true)} />}
          {canEnable && <Button loading={props.loading} text="Enable" fullWidth onClick={() => setShowConfirmEnable(true)} />}
        </div>
      </div>
      <ConfirmationModal
        open={showConfirmDisable}
        setOpen={setShowConfirmDisable}
        prompt="Are you sure you want to disable this user?"

        actions={[{ text: 'Yes', onClick: () => { handleDisable() }, type: 'danger' }, { text: 'No', type: 'secondary', onClick: () => { setShowConfirmDisable(false) } }]}
      />
      <ConfirmationModal
        open={showConfirmDelete}
        setOpen={setShowConfirmDelete}
        prompt="Are you sure you want to delete this user?"
        actions={[{ text: 'Yes', onClick: () => { handleDelete() }, type: 'danger' }, { text: 'No', type: 'secondary', onClick: () => { setShowConfirmDelete(false) } }]}
      />
      <ConfirmationModal
        open={showConfirmEnable}
        setOpen={setShowConfirmEnable}
        prompt="Are you sure you want to enable this user?"
        actions={[{ text: 'Yes', onClick: () => { handleEnable() } }, { text: 'No', type: 'secondary', onClick: () => { setShowConfirmEnable(false) } }]}
      />
    </Modal>
  )
}
