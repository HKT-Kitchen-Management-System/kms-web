"use client"
import { MealTable } from "@/components/organisms/mealTable"
import { Meal } from "@prisma/client"
import * as React from "react"

export interface MealViewProps {
  meals: Meal[]
}
export default function MealsView(props: MealViewProps) {
  const [isClient, setIsClient] = React.useState(false)
  React.useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return <div>Loading...</div>
  }
  return (
    <div className="w-full h-full bg-white">
      <div className="w-full h-full bg-white px-8">
        <MealTable meals={props.meals} onCreate={() => { }} onRowClicked={() => { }} />
      </div>
    </div>
  )
}

