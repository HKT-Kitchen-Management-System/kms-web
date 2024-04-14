'use client'
import { Prisma } from "@prisma/client";
import { useWindowSize } from "@uidotdev/usehooks";
import { UserModal, UserParams } from "../userModal";
export interface EditUserModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: UserParams, id: number) => void
  loading: boolean
  user: Prisma.UserGetPayload<{}>
  onDelete: (userId: number) => void
}

export function EditUserModal(props: EditUserModalProps) {
  const ws = useWindowSize()

  if (!ws.width || !ws.height) return null
  return (
    <UserModal
      onDelete={() => props.onDelete(props.user.id)}
      title="Edit User"
      open={props.open}
      setOpen={props.setOpen}
      onSubmit={(params) => props.onSubmit(params, props.user.id)}
      loading={props.loading}
      firstName={`${props.user.firstName}`}
      lastName={`${props.user.lastName}`}
      email={`${props.user.email}`}
      phone={`${props.user.internationalPhone}`}
    />
  )
}
