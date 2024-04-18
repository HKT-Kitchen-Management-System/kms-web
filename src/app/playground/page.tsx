import { Services } from "@/services";
import { Playground } from "./Playground";
import { clerkClient } from "@clerk/nextjs";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { NextRequest } from "next/server";
import { prisma } from "@/prisma";
import ActionRequiredEmail from "@/components/templates/ActionRequiredEmail";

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

  const template = ActionRequiredEmail({ order, name: coordinator.firstName })
  await Services.Email.send(template, 'Email', coordinator.email)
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

