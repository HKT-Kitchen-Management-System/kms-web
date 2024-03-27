'use client'
import { UserListItem, UserListItemProps } from "@/components/molecules/userListItem";
import { User } from "@prisma/client";
import { useStyles } from "./styles";

export interface UserListProps {
  orders: UserListItemProps[];
  onUserClick: (user: User) => void;
}
// (user: { id: number; firstName: string | null; lastName: string | null; role: Role; }) => void'.
export function OrderList(props: UserListProps) {
  const $styles = useStyles()

  return (
    <div style={$styles.listContainer}>
      {
        props.orders.map((user) => (
          <UserListItem onClick={props.onUserClick} key={user.user.id} user={user.user} />
        ))
      }
    </div>
  )
}
