'use client'
import { Meal, Menu } from "@prisma/client";
import { useStyles } from "./styles";
import { Text } from "@/components/atoms/text";
import { ButtonWrapper } from "@/components/atoms/buttonWrapper";
import { Icon } from "@/components/atoms/icon";
import { colors } from "@/theme";
import { MenuWithItems } from "@/types";

export interface MealListItemProps {
  meal: MenuWithItems['items'][0]
  checked: boolean
  onClick: (meal: MenuWithItems['items']['0']) => void;
  editing: boolean
}
export function MealListItem(props: MealListItemProps) {
  const $styles = useStyles()
  function handleClick() {
    props.onClick(props.meal)
    props.meal
  }
  return (
    <div style={$styles.root}>
      <div style={$styles.left}>
        <Text color={colors.teal} align="left" text={`${props.meal.name}`.toUpperCase()} variant='h5' />
        <Text align="left" text={`${props.meal.description}`} variant="body2" />
      </div>
      <div style={$styles.right}>
        <ButtonWrapper fullWidth onClick={handleClick}>
          {!props.editing && (<Icon icon="OpenInNew" size="large" color={colors.background} />)}
          {props.editing && props.checked && (<Icon icon="RadioButtonChecked" size="large" color={colors.background} />)}
          {props.editing && !props.checked && (<Icon icon="RadioButtonUnchecked" size="large" color={colors.background} />)}
        </ButtonWrapper>
      </div>
    </div>
  )
}
