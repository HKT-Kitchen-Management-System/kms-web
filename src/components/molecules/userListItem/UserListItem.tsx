'use client'
import { Menu } from "@prisma/client";
import { useStyles } from "./styles";
import { Text } from "@/components/atoms/text";
import { ButtonWrapper } from "@/components/atoms/buttonWrapper";
import { Icon } from "@/components/atoms/icon";
import { colors } from "@/theme";
import { OrderWithMenuOptionsAndShifts } from "@/types";

export interface MenuListItemProps {
  menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']
  checked: boolean
  onClick: (order: OrderWithMenuOptionsAndShifts['menuOptions']['0']) => void
  editing: boolean
}
export function UserListItem() {
  const $styles = useStyles()
  function handleClick() {
  }
  return (
    <div style={$styles.root}>
      <div style={$styles.left}>
        <Text color={colors.teal} align="left" text={`Test`.toUpperCase()} variant='h5' />
        <Text align="left" text={`Test`} variant="body2" />
      </div>
      <div style={$styles.right}>
        <ButtonWrapper fullWidth onClick={handleClick}>
          <Icon icon="Edit" size="large" color={colors.background} />
          <Icon icon="RadioButtonChecked" size="large" color={colors.background} />
          <Icon icon="RadioButtonUnchecked" size="large" color={colors.background} />
        </ButtonWrapper>
      </div>
    </div>
  )
}