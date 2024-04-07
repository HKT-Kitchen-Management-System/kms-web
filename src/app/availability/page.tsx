
import React from "react";
import { Services } from "@/services";
import { AvailabilityView } from "./AvailabilityView";
import { HandlePageError } from "@/components/molecules/handlePageError";
import { handlePage } from "@/services/AuthService";

export default async function Page() {
  const { authorized, authenticated, user } = await handlePage('myAvailability')
  if (!authorized || !authenticated) {
    return <HandlePageError handlePageError={{ authorized, authenticated, user }} />
  }

  if (!user) {
    return null
  }

  const shifts = await Services.Shift.getShiftsByMealArtistId(`${user.clerkId}`)

  return (
    <div>
      <AvailabilityView shifts={shifts} />
    </div>
  )
}
