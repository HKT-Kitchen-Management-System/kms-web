"use client"
import { LoadingScreen } from "@/components/molecules/loadingScreen"
import { CreateMealModal, CreateMealParams } from "@/components/organisms/createMealModal"
import { EditMealModal, SubmitMealParams } from "@/components/organisms/editMealModal"
import { MealParams } from "@/components/organisms/mealModal"
import { MealTable } from "@/components/organisms/mealTable"
import { Services } from "@/services"
import { MenuWithItems, PossibleMeals } from "@/types"
import { Meal, Prisma } from "@prisma/client"
import * as React from "react"

export interface MealViewProps {
  meals: Prisma.MealGetPayload<{ include: { mealArtists: true } }>[]
  mealArtists: Prisma.UserGetPayload<{ include: { meals: true } }>[]
}
export default function MealsView(props: MealViewProps) {
  const [isClient, setIsClient] = React.useState(false)
  const [mealOpen, setMealOpen] = React.useState(false)
  const [selectedMeal, setSelectedMeal] = React.useState<Prisma.MealGetPayload<{ include: { mealArtists: true } }> | null>(null)
  const [createOpen, setCreateOpen] = React.useState(false)
  const [meals, setMeals] = React.useState<Prisma.MealGetPayload<{ include: { mealArtists: true } }>[]>(props.meals)
  React.useEffect(() => {
    setIsClient(true)
  }, [])

  function handleCreate() {
    console.log('create')
    setCreateOpen(true)
  }


  function handleCreateMeal(params: MealParams) {
    (async () => {
      console.log(params)
      setCreateOpen(false)
      const meal = await Services.Meal.addMeal(params)
      await Services.Meal.addMealArtistsToMeal(meal.id, params.mealArtistIds)
      const mealWithArtists = await Services.Meal.getById(meal.id)
      if (!mealWithArtists) return
      setMeals([...meals, mealWithArtists])
    })()
  }

  function handleUpdateMeal(params: MealParams, id: number) {
    (async () => {
      console.log(params)
      setMealOpen(false)
      const meal = await Services.Meal.updateMeal(params, id)
      if (!meal) return
      setMeals([...meals.filter((m) => m.id !== meal.id), meal])
    })()
  }

  function handleRowClick(row: Prisma.MealGetPayload<{ include: { mealArtists: true } }>) {
    setSelectedMeal(row)
    setMealOpen(true)
  }

  if (!isClient) {
    return <LoadingScreen />
  }

  return (
    <div className="w-full h-full bg-white">
      <div className="w-full h-full bg-white px-8">
        <MealTable
          meals={meals}
          onCreate={handleCreate}
          onRowClicked={handleRowClick}
        />
      </div>
      {
        mealOpen && selectedMeal && (
          <EditMealModal
            meal={selectedMeal as MenuWithItems['items']['0']}
            open={mealOpen}
            setOpen={setMealOpen}
            mealArtists={props.mealArtists}
            onSubmit={handleUpdateMeal}
            loading={false}
          />
        )
      }
      <CreateMealModal
        mealArtists={props.mealArtists}
        meals={props.meals as any}
        open={createOpen}
        setOpen={setCreateOpen}
        onSubmit={handleCreateMeal}
        loading={false}
      />
    </div>
  )
}

