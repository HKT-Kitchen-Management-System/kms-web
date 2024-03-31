"use client"
import { UserTable } from "@/components/organisms/userTable";
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from "react";

export interface UserTableProps {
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
            type="Past"
            users={[]} />
    </div>
    )
}