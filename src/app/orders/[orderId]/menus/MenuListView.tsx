"use client"
import { QuotePreview } from '@/components/molecules/quotePreview'
import { CreateMenuModal } from '@/components/organisms/createMenuModal/CreateMenuModal'
import { OrderWithMenuOptionsAndShifts, PossibleMeals } from '@/types'
import { Customer, Event } from "@prisma/client"
import React from 'react'
import { useMenuListView } from './useMenuListView'
import { useStyles } from './styles'
import { MenuOptionsTable } from '@/components/organisms/menuOptionsTable'
import { Button } from '@/components/atoms/button'

export interface MenuListViewProps {
  order: OrderWithMenuOptionsAndShifts
  selectedMenus: OrderWithMenuOptionsAndShifts['menuOptions']
  possibleMenus: OrderWithMenuOptionsAndShifts['menuOptions']
  customer: Customer
  event: Event
  possibleMeals: PossibleMeals[]
}
export function MenuListView(props: MenuListViewProps) {
  const menuListView = useMenuListView(props)
  const $styles = useStyles()

  if (!props.order) return (<div>Order not found</div>)
  if (!props.selectedMenus || !menuListView.selectedMenus) return (<div>Menus not found</div>)
  if (!menuListView.selectedMenus) return (<div>No menus found</div>)
  if (!menuListView.ws.width || !menuListView.ws.height) return null

  return (
    <>
      <CreateMenuModal
        meals={props.possibleMeals}
        open={menuListView.showCreateMealModal}
        setOpen={menuListView.setShowCreateMealModal}
        loading={menuListView.loading}
        onSubmit={menuListView.handleSubmitMenu}
      />
      <div style={$styles.root}>
        <div style={$styles.table}>
          <MenuOptionsTable
            menus={menuListView.possibleMenus}
            onRowClicked={menuListView.handleMenuClick}
            handleUpdateMealPositions={menuListView.handleUpdateMealPositions}
            editing={menuListView.editing}
            handleButtonClick={menuListView.handleButtonClick}
            possibleMenus={menuListView.possibleMenus}
            setSelectedMenus={menuListView.setSelectedMenus}
            handleCreateNewClick={menuListView.handleCreateNewClick}
            selectedMenuIds={menuListView.selectedMenuIds}
            selectedMenus={menuListView.selectedMenus}
            handleMenuClick={menuListView.handleMenuClick}
            orderId={menuListView.orderId}
            title="Selected Menus"
          />
        </div>
        <div className='flex items-end w-full justify-center'>
          <Button text='See Preview' onClick={menuListView.onSeePreviewClick} />
        </div>
      </div>
    </>
  )
}

function QuotePreviewWrapper({ children, menuListView }: { children: React.ReactNode, menuListView: ReturnType<typeof useMenuListView> }) {
  if (!menuListView.ws.width) return null
  if (menuListView.ws.width < 1100) {
    return (
      <div style={menuListView.$styles.mobileQuoteContainer}>
        {children}
      </div>
    )
  }
  return (
    <div style={menuListView.$styles.quoteContainer}>
      {children}
    </div>
  )
}

function renderQuotePreview(menuListView: ReturnType<typeof useMenuListView>, props: MenuListViewProps) {
  return (
    <QuotePreviewWrapper menuListView={menuListView}>
      <QuotePreview
        order={menuListView.order}
        menus={menuListView.selectedMenus}
        event={props.event}
        customer={props.customer}
      />
    </QuotePreviewWrapper>
  )
}
