'use client'
import { UserListItem, UserListItemProps } from "@/components/molecules/userListItem";
import { User } from "@prisma/client";
import { useStyles } from "./styles";

export interface UserListProps {
  users: Pick<UserListItemProps, 'user'>[];
  onUserClick: (user: User) => void;
}
// (user: { id: number; firstName: string | null; lastName: string | null; role: Role; }) => void'.
export function UserList(props: UserListProps) {
  const $styles = useStyles()

  return (
    <div style={$styles.listContainer}>
      {
        props.users.map((user) => (
          <UserListItem onClick={props.onUserClick} key={user.user.id} user={user.user} />
        ))
      }
    </div>
  )
}
