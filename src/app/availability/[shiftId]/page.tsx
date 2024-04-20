import { Services } from "@/services";
import { AvailabilityPromptView } from "./AvailabilityPromptView";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";

export default async function Home({ params }: { params: { shiftId: string } }) {
  const { authorized, authenticated, user } = await handlePage('myAvailability')
  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }

  const shift = await Services.Shift.getById(parseInt(params.shiftId))
  if (!shift) {
    return (
      <div>
        Shift not found
      </div>
    )
  }
  const order = await Services.Order.getById(shift.orderId)
  if (!order) {
    return (
      <div>
        Order not found
      </div>
    )
  }

  const mealArtist = await Services.User.getUserById(shift.mealArtistId)

  if (!mealArtist) {
    return (
      <div>
        Meal Artist not found
      </div>
    )
  }

  if (shift?.mealArtistId !== mealArtist.id) {
    return (
      <div>
        Unauthorized
      </div>
    )
  }


  return (
    <AvailabilityPromptView order={order} shift={shift} />
  )
}
