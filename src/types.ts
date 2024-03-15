import { z } from "zod";
import {
  OrderCreateInputObjectSchema,
  CustomerCreateInputObjectSchema,
  RequestCreateOneSchema,
  EventCreateInputObjectSchema,

  /**
  * @description Enum Schemas 
   **/
  StateSchema,
  StatusSchema,
  RoleSchema,
  RequestTypeSchema,
  UserTypeSchema,
  EventTypeSchema,
  OrderStatusSchema,
} from "../prisma/generated/schemas"

export type RequestCreateOneInput = z.infer<typeof RequestCreateOneSchema>;
export type EventCreateInputObject = z.infer<typeof EventCreateInputObjectSchema>
export type OrderCreateInputObject = z.infer<typeof OrderCreateInputObjectSchema>
export type CustomerCreateInputObject = z.infer<typeof CustomerCreateInputObjectSchema>

export type State = z.infer<typeof StateSchema>
export type Status = z.infer<typeof StatusSchema>
export type RequestType = z.infer<typeof RequestTypeSchema>
export type Role = z.infer<typeof RoleSchema>
export type UserType = z.infer<typeof UserTypeSchema>
export type EventType = z.infer<typeof EventTypeSchema>
export type OrderStatus = z.infer<typeof OrderStatusSchema>

export const Schemas = {
  RequestCreateOneSchema,
  EventTypeSchema,
  UserTypeSchema,
  StatusSchema,
  StateSchema,
  CustomerCreateInputObjectSchema,
  RoleSchema,
  RequestTypeSchema,
  OrderStatusSchema,
  EventCreateInputObjectSchema,
  OrderCreateInputObjectSchema
}
