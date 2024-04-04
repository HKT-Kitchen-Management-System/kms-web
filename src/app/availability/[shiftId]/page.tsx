import ApplicationError from "@/error";
import { Services } from "@/services";
import { auth } from "@clerk/nextjs";
import { User } from "@prisma/client";
import { AvailabilityPromptView } from "./AvailabilityPromptView";

export default async function Home({ params }: { params: { shiftId: string } }) {
  const { userId } = auth()

  let user: User | null = null
  if (userId) {
    try {
      user = await Services.User.getOrCreateOrUpdateUser()
    } catch (error) {
      const e = new ApplicationError({ name: 'AUTHENTICATION_ERROR', errorMessage: 'Authentication error occurred, could not load user', cause: error })
      console.error("application error", e);
    }
  }

  if (!user) {
    return (
      <div>
        Something went wrong
      </div>
    )
  }
  if (user.type !== 'MEAL_ARTIST') {
    return (
      <div>
        You are not authorized to view this page
      </div>
    )
  }

  const shift = await Services.Shift.getById(parseInt(params.shiftId))
  if (!shift) {
    return (
      <div>
        Shift not found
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
    <AvailabilityPromptView shift={shift} />
  )
}
