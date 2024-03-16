'use client'
import { Order, Event, Customer } from "@prisma/client";
import { useStyles } from "./styles";
import { Text } from "@/components/atoms/text";
import { ButtonWrapper } from "@/components/atoms/buttonWrapper";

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
        <Text text={'+ Create New'} variant="body1" />
      </div>
    </ButtonWrapper>
  )
}
