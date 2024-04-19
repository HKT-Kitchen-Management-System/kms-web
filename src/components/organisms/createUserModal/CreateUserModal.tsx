'use client'
import { useWindowSize } from "@uidotdev/usehooks";
import React from 'react';
import { UserModal, UserParams } from "../userModal";
export interface CreateUserModalProps {
  open: boolean
  setOpen: (open: boolean) => void
  onSubmit: (params: UserParams) => void
  loading: boolean
}

export function CreateUserModal(props: CreateUserModalProps) {
  const ws = useWindowSize()

  if (!ws.width || !ws.height) return null
  return (
    <UserModal
      active={true}
      isCurrentUser={false}
      title="Create User"
      open={props.open}
      setOpen={props.setOpen}
      onSubmit={(params) => props.onSubmit(params)}
      loading={props.loading}
    />
  )
}
