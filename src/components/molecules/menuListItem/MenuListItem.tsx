'use client'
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
  dragHandle?: React.ReactNode
  editing: boolean
}
export function MenuListItem(props: MenuListItemProps) {
  const $styles = useStyles()
  function handleClick() {
    props.onClick(props.menu)
    props.menu
  }
  return (
    <div style={$styles.root}>
      <div className="flex items-center gap-8">
        <div style={{ opacity: props.editing ? 0 : 1 }}>
          {
            props.dragHandle
              ? props.editing ? null : props.dragHandle
              : <Icon icon="DragIndicatorIcon" size="large" color={'black'} />
          }

        </div>
        <div style={$styles.left}>
          <Text color={colors.teal} align="left" text={`${props.menu.name}`.toUpperCase()} variant='h5' />
          <Text align="left" text={`${props.menu.description}`} variant="body2" />
        </div>
      </div>
      <div style={$styles.right}>
        <ButtonWrapper fullWidth onClick={handleClick}>
          {!props.editing && (<Icon icon="LaunchIcon" size="large" color={colors.background} />)}
          {props.editing && props.checked && (<Icon icon="RadioButtonChecked" size="large" color={colors.background} />)}
          {props.editing && !props.checked && (<Icon icon="RadioButtonUnchecked" size="large" color={colors.background} />)}
        </ButtonWrapper>
      </div>
    </div>
  )
}
