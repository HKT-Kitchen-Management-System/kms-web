"use client"
import * as React from "react"
import { UserTable } from "@/components/organisms/userTable";
import { useEffect, useState } from "react";
import { UserListSummary } from "@/types";
import { Prisma, User } from "@prisma/client";
import { Services } from "@/services";
import { UserParams } from "@/components/organisms/userModal";
import { nanoid } from "nanoid";
import { EditUserModal } from "@/components/organisms/editUserModal";
import { CreateUserModal } from "@/components/organisms/createUserModal";
import { sendAvailabilityQueries, sendAvailabilityQueriesToMealArtist, userHasActiveShifts } from "@/utils/order";


export interface UserTableProps {
  users: UserListSummary[];
  currentUserId: number
}

export function UserTableView(props: UserTableProps) {
  const [isClient, setIsClient] = useState(false)
  const [userOpen, setUserOpen] = React.useState(false)
  const [selectedUser, setSelectedUser] = React.useState<Prisma.UserGetPayload<{}> | null>(null)
  const [selectedUserHasActiveShifts, setSelectedUserHasActiveShifts] = React.useState(false)
  const [users, setUsers] = React.useState<Prisma.UserGetPayload<{}>[]>(props.users)
  const [createOpen, setCreateOpen] = React.useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    (async () => {
      if (!selectedUser) return
      if (!selectedUser.clerkId) {
        console.error('Selected user does not have a clerkId')
        return
      }
      const activeShifts = await userHasActiveShifts(selectedUser.clerkId)
      console.log('activeShifts', activeShifts)
      setSelectedUserHasActiveShifts(activeShifts)
    })()
  }, [selectedUser])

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
      setUserOpen(false)
      const user = await Services.User.updateUser({
        firstName: params.firstName,
        lastName: params.lastName,
        internationalPhone: params.phone,
        email: params.email,
      }, id)
      setUsers([...users.filter((m) => m.id !== user.id), user])
    })()
  }

  function handleCreateClick() {
    setCreateOpen(true)
  }

  function handleRowClick(row: Prisma.UserGetPayload<{}>) {
    setSelectedUser(row)
    setUserOpen(true)
  }

  function handleDisableUser(id: number) {
    setUserOpen(false)
    Services.User.disableUser(id).catch((e) => {
      console.error("Error disabling user by id: ", id, e)
    })
    setUsers([...users.filter((m) => m.id !== id)])
  }

  function handleDeleteUser(id: number) {
    setUserOpen(false)
    Services.User.deleteUser(id).catch((e) => {
      console.error("Error deleting user by id: ", id, e)
    })
    setUsers([...users.filter((m) => m.id !== id)])
  }


  function handleRoleChange(row: UserListSummary, role: UserListSummary['role']) {
    (async () => {
      const currentRole = users.find((m) => m.id === row.id)?.role
      const updatedRole = role
      if (currentRole === 'GUEST' && updatedRole !== 'GUEST') {
        setUsers([...users.filter((m) => m.id !== row.id)])
      }
      await Services.User.updateUser({
        role: role,
      }, row.id)
    })()
  }

  async function handleOnCreateMealArtist(user: User) {
    console.log('creating meal artist')
    const orders = await Services.Order.getOrdersByStatus(['WAITING', 'READY'])
    for (const order of orders) {
      await sendAvailabilityQueries(order)
      const shift = await Services.Shift.createShiftForMealArtist(order, user)
      if (!shift) {
        console.error('Failed to create shift for meal artist')
        return
      }
      await sendAvailabilityQueriesToMealArtist(shift)
    }
  }

  function handleTypeChange(row: UserListSummary, type: UserListSummary['type']) {
    (async () => {
      const updatedUser = await Services.User.updateUser({
        type: type,
      }, row.id)
      if (type === 'MEAL_ARTIST') {
        await handleOnCreateMealArtist(updatedUser)
      }
    })()
  }

  return (
    <div className="p-4">
      <UserTable
        title="Active Users"
        handleRoleChange={handleRoleChange}
        handleTypeChange={handleTypeChange}
        onCreate={handleCreateClick}
        onRowClicked={handleRowClick}
        users={users}
      />
      {
        userOpen && selectedUser && (
          <EditUserModal
            hasActiveShifts={selectedUserHasActiveShifts}
            isCurrentUser={selectedUser.id === props.currentUserId}
            onDisable={handleDisableUser}
            onDelete={handleDeleteUser}
            user={selectedUser}
            open={userOpen}
            setOpen={setUserOpen}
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
