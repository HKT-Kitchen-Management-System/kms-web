
import React from "react";
import { Services } from "@/services";
import { UserTableView } from "./userTableView";
import { handlePage } from "@/services/AuthService";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { validateClerkId } from "@/utils/validation";

export default async function Page() {
  const { authorized, authenticated, user } = await handlePage('users')
  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }

  const users = await Services.User.getUsers()
  if (!users) {
    return null
  }

  if (!user) {
    return null
  }

  return (
    <div>
      <UserTableView users={users.filter(u => validateClerkId(u.clerkId))} currentUserId={user.id} />
    </div>
  )
}
