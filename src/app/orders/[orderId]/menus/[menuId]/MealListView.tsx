"use client"
import { Button } from '@/components/atoms/button';
import { Tabs } from '@/components/atoms/tabs';
import { Text } from "@/components/atoms/text";
import { MenuPreview } from '@/components/molecules/menuPreview';
import { EditMealModal } from '@/components/organisms/editMealModal';
import { MenuWithItems, OrderWithMenuOptionsAndShifts, PossibleMeals } from '@/types';
import { Customer, Event, Prisma } from "@prisma/client";
import React from 'react';
import { useMealListView } from './useMealListView';
import { useStyles } from './styles';
import { MenuDetails } from '@/components/templates/menuDetails';

export interface MealListViewProps {
  order: OrderWithMenuOptionsAndShifts
  menu: MenuWithItems
  customer: Customer
  event: Event
  possibleMeals: PossibleMeals
  mealArtists: Prisma.UserGetPayload<{ include: { meals: true } }>[]
}


export function MealListView(props: MealListViewProps) {
  const mealListView = useMealListView(props)
  const $styles = useStyles()

  function renderMenuDetails() {
    return (
      <MenuDetails
        menu={mealListView.menu}
        handleUpdateMealPositions={mealListView.handleUpdateMealPositions}
        setMeals={mealListView.setMeals}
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
          mealListView.ws.width < 1100 &&
          <div style={$styles.mobileLayout}>
            <Tabs
              labelSize="h3"
              textColor="snow"
              tabs={{
                "Details":
                  renderMenuDetails(),
                "Preview":
                  <div style={$styles.mobileQuoteContainer}>
                    <MenuPreview order={props.order} menu={mealListView.menu} event={props.event} customer={props.customer} />
                  </div>,
              }}
            />
          </div>
        }

        {
          mealListView.ws.width > 1099 &&
          <div style={$styles.desktopLayout}>
            {renderMenuDetails()}
            <div style={$styles.quoteContainer}>
              <MenuPreview order={props.order} menu={mealListView.menu} event={props.event} customer={props.customer} />
            </div>
          </div>
        }
        <div className='flex justify-center items-center my-8 w-1/2'>
          <Button fullWidth iconLeft='Save' text="Save" onClick={mealListView.handleSubmitMenu} />
        </div>

      </div>
    </>
  )
}
