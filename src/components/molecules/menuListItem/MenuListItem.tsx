'use client'
import React, { useEffect } from "react";
import { useStyles } from "./styles";
import { Text } from "@/components/atoms/text";
import { ButtonWrapper } from "@/components/atoms/buttonWrapper";
import { Icon } from "@/components/atoms/icon";
import { colors } from "@/theme";
import { OrderWithMenuOptionsAndShifts } from "@/types";
import { useMemo } from "react";
import SelectInput from "@/components/atoms/selectinput/SelectInput";

export type OnOptionSelect = (option: 'Selected' | 'Not Selected', menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']) => void
export interface MenuListItemProps {
  menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']
  checked: boolean
  onClick: (order: OrderWithMenuOptionsAndShifts['menuOptions']['0']) => void
  dragHandle?: React.ReactNode
  editing: boolean
  onOptionSelect: OnOptionSelect
  order: OrderWithMenuOptionsAndShifts
}
export const optionMap: { [key: string]: string } = {
  'Selected': '1',
  'Not Selected': '2'
}
export const optionMapReverse: { [key: string]: 'Selected' | 'Not Selected' } = {
  '1': 'Selected',
  '2': 'Not Selected',
}

function onOptionSelect(option: string, menu: OrderWithMenuOptionsAndShifts['menuOptions']['0'], cb: OnOptionSelect) {
  cb(optionMapReverse[option], menu)
}

export function MenuListItem(props: MenuListItemProps) {
  const $styles = useStyles()
  const [value, setValue] = React.useState(props.order.selectedMenus.map(t => t.id).includes(props.menu.id) ? optionMap['Selected'] : optionMap['Not Selected'])

  useEffect(() => {
    onOptionSelect(value, props.menu, props.onOptionSelect)
  }, [value, props.menu, props.onOptionSelect])

  const options = useMemo(() => {
    return [{ label: 'Not Selected', value: '2', bg: colors.gray }, { label: 'Selected', value: '1', bg: colors.success },]
  }, [])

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
      {
        props.editing ||
        <div>
          <SelectInput options={options} value={value} setValue={setValue} fullWidth={true} name='name' />
        </div>
      }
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
