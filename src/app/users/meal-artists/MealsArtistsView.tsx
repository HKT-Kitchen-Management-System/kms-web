"use client"
import { LoadingScreen } from "@/components/molecules/loadingScreen"
import { CreateMealArtistModal } from "@/components/organisms/createMealArtistModal"
import { EditMealArtistModal } from "@/components/organisms/editMealArtistModal"
import { MealArtistParams } from "@/components/organisms/mealArtistModal"
import { MealArtistTable } from "@/components/organisms/mealArtistTable"
import { Services } from "@/services"
import { Prisma } from "@prisma/client"
import { nanoid } from "nanoid"
import * as React from "react"


type MealArtist = Prisma.UserGetPayload<{
  include: { meals: true },
  where: {
    AND: [
      {
        type: 'MEAL_ARTIST',
      },
      {
        clerkId: {
          not: { contains: ' ' }
        }
      },
      {
        clerkId: {
          startsWith: 'user_'
        }
      }
    ]
  }
}>
export interface MealArtistsViewProps {
  meals: Prisma.MealGetPayload<{ include: { mealArtists: true } }>[]
  mealArtists: MealArtist[]
}
export default function MealsArtistsView(props: MealArtistsViewProps) {
  const [isClient, setIsClient] = React.useState(false)
  const [mealArtistOpen, setMealOpen] = React.useState(false)
  const [selectedMealArtist, setSelectedMealArtist] = React.useState<Prisma.UserGetPayload<{ include: { meals: true } }> | null>(null)
  const [createOpen, setCreateOpen] = React.useState(false)
  const [mealArtists, setMealArtists] = React.useState<MealArtist[]>(props.mealArtists)
  const [meals, setMeals] = React.useState<Prisma.MealGetPayload<{ include: { mealArtists: true } }>[]>(props.meals)
  React.useEffect(() => {
    setIsClient(true)
  }, [])

  function handleCreate() {
    console.log('create')
    setCreateOpen(true)
  }


  function handleCreateMealArtist(params: MealArtistParams) {
    (async () => {
      console.log(params)
      setCreateOpen(false)
      const mealArtist = await Services.User.addUser({
        type: 'MEAL_ARTIST',
        clerkId: nanoid(),
        firstName: params.firstName,
        lastName: params.lastName,
        picture: params.picture,
        internationalPhone: params.phone,
        specialty: params.specialty,
        email: params.email,
      })
      await Services.User.addMealsToUser(mealArtist.id, params.mealIds)
      const userWithMeals: MealArtist | null = await Services.User.getMealArtistById(mealArtist.id)
      if (!userWithMeals) return
      setMealArtists([...mealArtists, userWithMeals])
    })()
  }

  function handleUpdateMealArtist(params: MealArtistParams, id: number) {
    (async () => {
      setMealOpen(false)
      await Services.User.updateUser({
        firstName: params.firstName,
        lastName: params.lastName,
        picture: params.picture,
        internationalPhone: params.phone,
        specialty: params.specialty,
        email: params.email,
      }, id)
      await Services.User.updateMealsAttachedToUser(id, params.mealIds)
      const userWithMeals = await Services.User.getMealArtistById(id)
      if (!userWithMeals) return
      setMealArtists([...mealArtists.filter((m) => m.id !== userWithMeals.id), userWithMeals])
      const newMeals = await Services.Meal.getAll()
      setMeals(newMeals)
      setSelectedMealArtist(null)
    })()
  }

  function handleRowClick(row: Prisma.UserGetPayload<{ include: { meals: true } }>) {
    setSelectedMealArtist(row)
    setMealOpen(true)
  }

  if (!isClient) {
    return <LoadingScreen />
  }

  return (
    <div className="w-full h-full bg-white">
      <div className="w-full h-full bg-white px-8">
        <MealArtistTable
          users={mealArtists}
          onCreate={handleCreate}
          onRowClicked={handleRowClick}
        />
      </div>
      {
        mealArtistOpen && selectedMealArtist && (
          <EditMealArtistModal
            mealArtist={selectedMealArtist}
            open={mealArtistOpen}
            setOpen={setMealOpen}
            meals={meals}
            onSubmit={handleUpdateMealArtist}
            loading={false}
          />
        )
      }
      <CreateMealArtistModal
        meals={props.meals}
        open={createOpen}
        setOpen={setCreateOpen}
        onSubmit={handleCreateMealArtist}
        loading={false}
      />
    </div>
  )
}

