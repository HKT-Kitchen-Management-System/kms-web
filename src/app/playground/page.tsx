import { Services } from "@/services";
import { Playground } from "./Playground";
import { clerkClient } from "@clerk/nextjs";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { NextRequest } from "next/server";
import { prisma } from "@/prisma";
import ActionRequiredEmail from "@/components/templates/ActionRequiredEmail";
import AvailabilityChangeEmail, { AvailabilityChangeEmailProps } from "@/components/templates/AvailabilityChangeEmail";

export default async function Page() {

  const order = await Services.Order.getById(295)
  const coordinator = await prisma.user.findUnique({ where: { id: 331 } })
  if (!coordinator) {
    return (
      <div>
        Coordinator not found
      </div>
    )
  }

  if (!order) {
    return (
      <div>
        Order not found
      </div>
    )
  }

  if (!coordinator?.email) {
    return (
      <div>
        Coordinator email not found
      </div>
    )

  }

  if (!coordinator.firstName) {
    return (
      <div>
        Coordinator first name not found
      </div>
    )
  }
  console.log('order', order)
  console.log('coordinator', coordinator)

  // const template = ActionRequiredEmail({ order, name: coordinator.firstName })
  const emailProps: AvailabilityChangeEmailProps = {
    order,
    name: coordinator.firstName,
    mealArtistName: 'John Doe',
    status: 'No Response'
  }
  const template = AvailabilityChangeEmail(emailProps)
  const subject = `Meal Artist Availability Change: 'John Doe'`
  await Services.Email.send(template, subject, coordinator.email, 'HKT Kitchen Management System')
  return (
    <div>
    </div>
  )
  //
  // return (
  //
  //   <Playground mealArtist={mealArtist} />
  // )
}

