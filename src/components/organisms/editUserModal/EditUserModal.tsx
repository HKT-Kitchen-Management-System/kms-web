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
  onDelete?: (userId: number) => void
  onDisable?: (userId: number) => void
  onEnable?: (userId: number) => void
  isCurrentUser: boolean
  hasActiveShifts: boolean
}

export function EditUserModal(props: EditUserModalProps) {
  const ws = useWindowSize()

  if (!ws.width || !ws.height) return null
  return (
    <UserModal
      hasActiveShifts={props.hasActiveShifts}
      active={props.user.active}
      onEnable={props.onEnable ? () => props.onEnable && props.onEnable(props.user.id) : undefined}
      onDelete={props.onDelete ? () => props.onDelete && props.onDelete(props.user.id) : undefined}
      isCurrentUser={props.isCurrentUser}
      onDisable={props.onDisable ? () => props.onDisable && props.onDisable(props.user.id) : undefined}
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
