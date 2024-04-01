"use server"
import { prisma } from '@/prisma'

export async function getShiftsByOrderId(orderId: number) {
  return prisma.shift.findMany({
    where: {
      orderId
    }
  })
}

// export async function updateShiftRequestStatus(shiftId: number, status: string) {
//   return prisma.shift.update({
//     where: {
//       id: shiftId
//     },
//     data: {
//       request: {
//         update: {
//           status: `${status}`
//         }
//       }
//     }
//   })
// }
