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
import { Services } from "@/services";

export type OnOptionSelect = (option: 'Selected' | 'Not Selected', menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']) => void
export interface MenuListItemProps {
  menu: OrderWithMenuOptionsAndShifts['menuOptions']['0']
  checked: boolean
  onClick: (order: OrderWithMenuOptionsAndShifts['menuOptions']['0']) => void
  dragHandle?: React.ReactNode
  editing: boolean
  orderId: number
}
export const optionMap: { [key: string]: string } = {
  'Selected': '1',
  'Not Selected': '2'
}
export const optionMapReverse: { [key: string]: 'Selected' | 'Not Selected' } = {
  '1': 'Selected',
  '2': 'Not Selected',
}

function onOptionSelect(option: 'Selected' | 'Not Selected', menu: OrderWithMenuOptionsAndShifts['menuOptions']['0'], orderId: number) {
  (async () => {
    console.log('option', option)
    if (option === 'Selected') {
      await Services.Order.addSelectedMenuOptionToOrder(menu.id, orderId)
      const newOrder = await Services.Order.getById(orderId)
      console.log('newOrder', newOrder)
      if (!newOrder) return
    } else {
      await Services.Order.removeMenuFromOrder(menu.id, orderId)
      const newOrder = await Services.Order.getById(orderId)
      if (!newOrder) return
    }
  })()
}

export function MenuListItem(props: MenuListItemProps) {
  const $styles = useStyles()
  const [order, setOrder] = React.useState<OrderWithMenuOptionsAndShifts | null>(null)
  const [value, setValue] = React.useState('')
  const [loading, setLoading] = React.useState(false)

  useEffect(() => {
    if (value === '') return
    onOptionSelect(optionMapReverse[value], props.menu, props.orderId)
  }, [value, props.menu, props.orderId])

  useEffect(() => {
    if (!order) return
    setValue(order?.selectedMenus.map(t => t.id).includes(props.menu.id) ? optionMap['Selected'] : optionMap['Not Selected'])
  }, [order, props.menu.id])

  useEffect(() => {
    (async () => {
      try {
        setLoading(true)
        const order = await Services.Order.getById(props.orderId)
        console.log('order', order)
        setOrder(order)
        setLoading(false)
      } catch (e) {
        console.error(e)
        setLoading(false)
      }
    })()
  }, [props.orderId])

  const options = useMemo(() => {
    return [{ label: 'Not Selected', value: '2', bg: colors.gray }, { label: 'Selected', value: '1', bg: colors.success },]
  }, [])

  function handleClick() {
    props.onClick(props.menu)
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
        props.editing && !loading ||
        <div className="w-1/3">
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
