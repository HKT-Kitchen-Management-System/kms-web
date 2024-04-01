'use client'
import { User } from "@prisma/client";
import { useStyles } from "./styles";
import { Text } from "@/components/atoms/text";
import { ButtonWrapper } from "@/components/atoms/buttonWrapper";
import { Icon } from "@/components/atoms/icon";
import { colors } from "@/theme";
import { UserListSummary } from "@/types";

export interface UserListItemProps {
  user: User
  onClick: (user: User) => void
}
export function UserListItem(props: UserListItemProps) {
  const $styles = useStyles()
  function handleClick() {
    props.onClick(props.user)
  }
  return (
    <ButtonWrapper fullWidth onClick={handleClick}>
      <div style={$styles.root} >
          <div style={$styles.left}>
            <Icon icon="AccountCircle" size="large" color={colors.background} />
            <div className="flex flex-col">
            <Text color={colors.teal} align="left" text={`${props.user.firstName} ${props.user.lastName}`.toUpperCase()} variant='h5' />
            <Text align="left" text={`${props.user.role} | ${props.user.type}`} variant="body2" />
            </div>
          </div>
          <div style={$styles.right}>
            <Icon icon="Edit" size="large" color={colors.background} />
          </div>
      </div>
    </ButtonWrapper>
  )
}