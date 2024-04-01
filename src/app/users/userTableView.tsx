"use client"
import { UserTable } from "@/components/organisms/userTable";
import { Services } from "@/services";
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from "react";
import { User } from "@prisma/client"
import { UserListSummary } from "@/types"


export interface UserTableProps {
    users: UserListSummary[];
}

export function UserTableView(props: UserTableProps) {
const router = useRouter()
const query = useSearchParams()
const [isClient, setIsClient] = useState(false)
useEffect(() => {
    setIsClient(true)
}, [])
if (!isClient) {
    return null
    }
    return (
    <div className="p-4">
        <UserTable
            onCreate={() => {}}
            onRowClicked={() => {}}
            users={props.users}
        />
    </div>
    )
}