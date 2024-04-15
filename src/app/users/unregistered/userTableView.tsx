"use client"
import * as React from "react"
import { UserTable } from "@/components/organisms/userTable";
import { useEffect, useState } from "react";
import { UserListSummary } from "@/types";
import { Prisma } from "@prisma/client";
import { Services } from "@/services";

export interface UserTableProps {
  users: UserListSummary[];
}

export function UserTableView(props: UserTableProps) {
  const [isClient, setIsClient] = useState(false)
  const [users, setUsers] = React.useState<Prisma.UserGetPayload<{}>[]>(props.users)
  useEffect(() => {
    setIsClient(true)
  }, [])
  if (!isClient) {
    return null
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
        users={users}
      />
    </div>
  )
}
