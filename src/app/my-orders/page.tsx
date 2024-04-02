
import React from "react";
import { auth } from "@clerk/nextjs";
import { User } from "@prisma/client";
import ApplicationError from "@/error";
import { Services } from "@/services";
import { UserTableView } from "./userTableView";
import { MealArtistAvailabilityTable } from "@/components/organisms/mealArtistAvailabilityTable";

export default async function Page() {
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


  if (user.type !== 'MEAL_ARTIST' || !userId) {
    return (
      <div>
        Unauthorized
      </div>
    )
  }

  const shifts = await Services.Shift.getShiftsByMealArtistId(userId)

  return (
    <div>
      <MealArtistAvailabilityTable viewer="mealArtist" shifts={shifts} onRowClicked={() => { }} handleAvailabilityChange={() => { }} />
    </div>
  )
}
