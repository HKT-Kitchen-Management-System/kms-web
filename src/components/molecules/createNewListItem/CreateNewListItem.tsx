'use client'
import { Order, Event, Customer } from "@prisma/client";
import { useStyles } from "./styles";
import { Text } from "@/components/atoms/text";
import { ButtonWrapper } from "@/components/atoms/buttonWrapper";
import { colors } from "@/theme";

export interface CreateNewListItemProps {
  onClick: () => void
}
export function CreateNewListItem(props: CreateNewListItemProps) {
  const $styles = useStyles()
  function handleClick() {
    props.onClick()
  }
  return (
    <ButtonWrapper fullWidth onClick={handleClick}>
      <div style={$styles.root}>
        <Text text={'+ Create New'} color={colors.teal} variant="body1" />
      </div>
    </ButtonWrapper>
  )
}
