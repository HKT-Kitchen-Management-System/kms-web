'use client'
import { Menu } from "@prisma/client";
import { useStyles } from "./styles";
import { Text } from "@/components/atoms/text";
import { ButtonWrapper } from "@/components/atoms/buttonWrapper";
import { Icon } from "@/components/atoms/icon";
import { colors } from "@/theme";
import { UserListSummary } from "@/types";

export interface UserListItemProps {
  user: UserListSummary
  checked: boolean
  onClick: (user: UserListSummary) => void
  editing: boolean
}
export function UserListItem(props: UserListItemProps) {
  const $styles = useStyles()
  function handleClick() {
    props.onClick(props.user)
    props.user
  }
  // TODO: Align circle with name.
  return (
    <div style={$styles.root}>
      <div style={$styles.left}>
        <Text color={colors.teal} align="left" text={`${props.user.firstName} ${props.user.lastName}`.toUpperCase()} variant='h5' />
        <Text align="left" text={`${props.user.role}`} variant="body2" />
      </div>
      <div style={$styles.right}>
        <ButtonWrapper fullWidth onClick={handleClick}>
          {!props.editing && (<Icon icon="Edit" size="large" color={colors.background} />)}
          {props.editing && props.checked && (<Icon icon="RadioButtonChecked" size="large" color={colors.background} />)}
          {props.editing && !props.checked && (<Icon icon="RadioButtonUnchecked" size="large" color={colors.background} />)}
        </ButtonWrapper>
      </div>
    </div>
  )
}