import { z } from "zod";
import {
  UserCreateOneSchema,
  MealCreateOneSchema,
  UserDeleteOneSchema,
  UserUpdateOneSchema,
  OrderFindFirstSchema,
  OrderCreateOneSchema,
  OrderCreateInputObjectSchema,
  CustomerCreateInputObjectSchema,
  StateSchema,
  StatusSchema,
  RoleSchema,
  RequestTypeSchema,
  UserTypeSchema,
  EventTypeSchema,
  OrderStatusSchema,
} from "../prisma/generated/schemas"


export type UserCreateOneInput = z.infer<typeof UserCreateOneSchema>;
export type CreateUserData = UserCreateOneInput['data'];
export type MealArtistData = Pick<CreateUserData, 'firstName' | 'lastName' | 'specialty' | 'picture' | 'internationalPhone' | 'email'>;
export type UserDeleteOneInput = z.infer<typeof UserDeleteOneSchema>;
export type UserUpdateOneInput = z.infer<typeof UserUpdateOneSchema>;
export type UserUpdateOneData = UserUpdateOneInput['data'];
export type Order = z.infer<typeof OrderFindFirstSchema>;
export type OrderCreateOneInput = z.infer<typeof OrderCreateOneSchema>;
export type OrderCreateInputObject = z.infer<typeof OrderCreateInputObjectSchema>
export type CustomerCreateInputObject = z.infer<typeof CustomerCreateInputObjectSchema>

export type State = z.infer<typeof StateSchema>
export type Status = z.infer<typeof StatusSchema>
export type RequestType = z.infer<typeof RequestTypeSchema>
export type Role = z.infer<typeof RoleSchema>
export type UserType = z.infer<typeof UserTypeSchema>
export type EventType = z.infer<typeof EventTypeSchema>
export type OrderStatus = z.infer<typeof OrderStatusSchema>

const customer: CustomerCreateInputObject = {} as CustomerCreateInputObject
const order: OrderCreateInputObject = {} as OrderCreateInputObject


const OrderSchema = OrderFindFirstSchema

export const Schemas = {
  OrderSchema,
  RequestTypeSchema,
  UserTypeSchema,
  StatusSchema,
  UserDeleteOneSchema,
  MealCreateOneSchema,
  UserUpdateOneSchema,
  UserCreateOneSchema,
  StateSchema,
}
