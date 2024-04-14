"use client"
import * as React from "react"
import { UserTable } from "@/components/organisms/userTable";
import { useEffect, useState } from "react";
import { UserListSummary } from "@/types";
import { Prisma } from "@prisma/client";
import { Services } from "@/services";
import { UserParams } from "@/components/organisms/userModal";
import { nanoid } from "nanoid";
import { EditUserModal } from "@/components/organisms/editUserModal";
import { CreateUserModal } from "@/components/organisms/createUserModal";


export interface UserTableProps {
  users: UserListSummary[];
}

export function UserTableView(props: UserTableProps) {
  const [isClient, setIsClient] = useState(false)
  const [userOpen, setMealOpen] = React.useState(false)
  const [selectedUser, setSelectedUser] = React.useState<Prisma.UserGetPayload<{}> | null>(null)
  const [users, setUsers] = React.useState<Prisma.UserGetPayload<{}>[]>(props.users)
  const [createOpen, setCreateOpen] = React.useState(false)
  useEffect(() => {
    setIsClient(true)
  }, [])
  if (!isClient) {
    return null
  }
  function handleCreateUser(params: UserParams) {
    (async () => {
      console.log(params)
      setCreateOpen(false)
      const user = await Services.User.addUser({
        type: 'USER',
        clerkId: nanoid(),
        firstName: params.firstName,
        lastName: params.lastName,
        internationalPhone: params.phone,
        email: params.email,
      })
      setUsers([...users, user])
    })()
  }

  function handleUpdateUser(params: UserParams, id: number) {
    (async () => {
      console.log(params)
      setMealOpen(false)
      const user = await Services.User.updateUser({
        firstName: params.firstName,
        lastName: params.lastName,
        internationalPhone: params.phone,
        email: params.email,
      }, id)
      setUsers([...users.filter((m) => m.id !== user.id), user])
    })()
  }

  function handleDeleteUser() { }

  function handleCreateClick() {
    setCreateOpen(true)
  }

  function handleRowClick(row: Prisma.UserGetPayload<{}>) {
    setSelectedUser(row)
    setMealOpen(true)
  }

  function handleRoleChange(row: UserListSummary, role: UserListSummary['role']) {
    (async () => {
      const currentRole = users.find((m) => m.id === row.id)?.role
      const updatedRole = role
      console.log(currentRole, updatedRole)
      if (currentRole === 'GUEST' && updatedRole !== 'GUEST') {
        console.log('removing user from list')
        setUsers([...users.filter((m) => m.id !== row.id)])
      }
      await Services.User.updateUser({
        role: role,
      }, row.id)
    })()
  }
  function handleTypeChange(row: UserListSummary, type: UserListSummary['type']) {
    (async () => {
      await Services.User.updateUser({
        type: type,
      }, row.id)
    })()
  }

  return (
    <div className="p-4">
      <UserTable
        handleRoleChange={handleRoleChange}
        handleTypeChange={handleTypeChange}
        title="Unregistered Users"
        onCreate={handleCreateClick}
        onRowClicked={handleRowClick}
        users={users}
      />
      {
        userOpen && selectedUser && (
          <EditUserModal
            onDelete={handleDeleteUser}
            user={selectedUser}
            open={userOpen}
            setOpen={setMealOpen}
            onSubmit={handleUpdateUser}
            loading={false}
          />
        )
      }
      <CreateUserModal
        open={createOpen}
        setOpen={setCreateOpen}
        onSubmit={handleCreateUser}
        loading={false}
      />

    </div>
  )
}
