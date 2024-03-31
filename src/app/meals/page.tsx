import { HandlePageError } from "@/components/molecules/handlePageError"
import { Services } from "@/services"
import { handlePageRespose } from "@/services/AuthService"
import MealsView from "./MealsView"

export default async function Page() {
  const { authorized, authenticated, user }: handlePageRespose = await Services.Auth.handlePage('meals')

  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }

  const meals = await Services.Meal.getAll()

  return (
    <MealsView meals={meals} />
  )
}
