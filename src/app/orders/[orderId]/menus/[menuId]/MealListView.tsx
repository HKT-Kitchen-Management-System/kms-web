"use client"
import { Button } from '@/components/atoms/button';
import { Tabs } from '@/components/atoms/tabs';
import { Text } from "@/components/atoms/text";
import { MenuPreview } from '@/components/molecules/menuPreview';
import { EditMealModal } from '@/components/organisms/editMealModal';
import { MenuDetails } from '@/components/templates/menuDetails';
import { MenuWithItems, OrderWithMenuOptionsAndShifts, PossibleMeals } from '@/types';
import { Customer, Event, Prisma } from "@prisma/client";
import React from 'react';
import { useStyles } from './styles';
import { useMealListView } from './useMealListView';

export interface MealListViewProps {
  order: OrderWithMenuOptionsAndShifts
  menu: MenuWithItems
  customer: Customer
  event: Event
  possibleMeals: Set<PossibleMeals>
  mealArtists: Prisma.UserGetPayload<{ include: { meals: true } }>[]
}


export function MealListView(props: MealListViewProps) {
  const mealListView = useMealListView(props)
  const $styles = useStyles()

  if (!mealListView.ws.width || !mealListView.ws.height) return null
  if (!props.order) return (<div>Order not found</div>)
  if (!props.menu || !mealListView.menu) return (<div>Menu not found</div>)
  if (!mealListView.menu) return (<div>No menu found</div>)
  return (
    <>
      {
        mealListView.meal &&
        <EditMealModal
          meal={mealListView.meal}
          mealArtists={props.mealArtists}
          open={mealListView.showEditMealModal}
          setOpen={mealListView.setShowEditMealModal}
          loading={mealListView.loading}
          onSubmit={mealListView.handleSubmitMeal}
        />
      }
      <div style={$styles.root}>
        <div style={$styles.titleContainer}>
          <Text text={`ORD_${props.order.id} Menu Option: ${mealListView.menu.name}`} variant="h4" />
        </div>
        {
          mealListView.ws.width < 1100
            ? renderMobileLayout(mealListView, props, $styles)
            : renderDesktopLayout(mealListView, props, $styles)
        }
        <div className='flex justify-center items-center my-8 w-1/2'>
          <Button disabled={mealListView.menuName === ''} fullWidth iconLeft='Save' text="Save" onClick={mealListView.handleSubmitMenu} />
        </div>

      </div>
    </>
  )
}
function renderMobileLayout(mealListView: ReturnType<typeof useMealListView>, props: MealListViewProps, $styles: ReturnType<typeof useStyles>) {
  return (
    <div style={$styles.mobileLayout}>
      <Tabs
        labelSize="h3"
        textColor="snow"
        tabs={{
          "Details":
            renderMenuDetails(mealListView),
          "Preview": renderQuotePreview(mealListView, props, $styles)
        }}
      />
    </div>
  )
}

function renderDesktopLayout(mealListView: ReturnType<typeof useMealListView>, props: MealListViewProps, $styles: ReturnType<typeof useStyles>) {
  return (
    <div style={$styles.desktopLayout}>
      {renderMenuDetails(mealListView)}
      {renderQuotePreview(mealListView, props, $styles)}
    </div>
  )
}

function MenuPreviewWrapper({ children, mealListView, $styles }: { children: React.ReactNode, mealListView: ReturnType<typeof useMealListView>, $styles: ReturnType<typeof useStyles> }) {
  if (!mealListView.ws.width) return null
  if (mealListView.ws.width > 1099) {
    return (
      <div style={$styles.quoteContainer}>
        {children}
      </div>

    )
  }
}

function renderMenuDetails(mealListView: ReturnType<typeof useMealListView>) {
  return (
    <MenuDetails
      menu={mealListView.menu}
      handleUpdateMealPositions={mealListView.handleUpdateMealPositions}
      setMeals={mealListView.setMeals}
      setMenu={mealListView.setMenu}
      editing={mealListView.editing}
      selectedMealIds={mealListView.selectedMealIds}
      meals={mealListView.meals}
      handleMealClick={mealListView.handleMealClick}
      handleButtonClick={mealListView.handleButtonClick}
      menuName={mealListView.menuName}
      setMenuName={mealListView.setMenuName}
      setMenuDescription={mealListView.setMenuDescription}
      menuDescription={mealListView.menuDescription}
      menuPrice={mealListView.menuPrice}
      setMenuPrice={mealListView.setMenuPrice}
    />
  )
}


function renderQuotePreview(mealListView: ReturnType<typeof useMealListView>, props: MealListViewProps, $styles: ReturnType<typeof useStyles>) {
  return (
    <MenuPreviewWrapper mealListView={mealListView} $styles={$styles}>
      <MenuPreview
        menuItems={mealListView.menuItems}
        order={props.order}
        menu={mealListView.menu}
        event={props.event}
        customer={props.customer}
      />
    </MenuPreviewWrapper>
  )
}
