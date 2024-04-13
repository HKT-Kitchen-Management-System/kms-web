import { HandlePageError } from "@/components/molecules/handlePageError"
import { Services } from "@/services"
import { handlePageRespose } from "@/services/AuthService"
import MealsArtistsView from "./MealsArtistsView"

export default async function Page() {
  const { authorized, authenticated, user }: handlePageRespose = await Services.Auth.handlePage('mealArtists')

  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }

  const meals = await Services.Meal.getAll()
  const mealArtists = await Services.User.getMealArtists()
  if (!meals || !mealArtists) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} dataError />
  }

  return (
    <MealsArtistsView meals={meals} mealArtists={mealArtists} />
  )
}
