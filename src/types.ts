import { Prisma, User } from "@prisma/client";
import { Dispatch } from "react";
import { z } from "zod";
import {
  CustomerCreateInputObjectSchema,
  EventCreateInputObjectSchema,
  EventTypeSchema,
  MealCreateInputObjectSchema,
  MenuCreateInputObjectSchema,
  OrderCreateInputObjectSchema,
  OrderStatusSchema,
  RequestCreateOneSchema,
  RequestTypeSchema,
  RoleSchema,
  ShiftCreateOneSchema,

  /**
  * @description Enum Schemas
   **/
  StateSchema,
  StatusSchema,
  UserCreateInputObjectSchema,
  UserTypeSchema,
} from "../prisma/generated/schemas";
import ApplicationError from "./error";

export type RequestCreateOneInput = z.infer<typeof RequestCreateOneSchema>;
export type EventCreateInputObject = z.infer<typeof EventCreateInputObjectSchema>
export type OrderCreateInputObject = z.infer<typeof OrderCreateInputObjectSchema>
export type UserCreateInputObject = z.infer<typeof UserCreateInputObjectSchema>
export type CustomerCreateInputObject = z.infer<typeof CustomerCreateInputObjectSchema>
export type MenuCreateInputObject = z.infer<typeof MenuCreateInputObjectSchema>
export type MealCreateInputObject = z.infer<typeof MealCreateInputObjectSchema>
export type ShiftCreateOneInput = z.infer<typeof ShiftCreateOneSchema>
export type PossibleMeals = OrderWithMenuOptionsAndShifts['shifts']['0']['mealArtist']['meals']
export type OrderWithMenuOptionsAndShifts = Prisma.OrderGetPayload<{
  include: {
    event: true,
    menuOptions: {
      include: {
        items: true,
        request: true
      }
    },
    shifts: {
      include: {
        request: true,
        mealArtist: {
          include: {
            meals: true
          }
        },
      }
    },
  }
}>
export type MenuWithItems = Prisma.MenuGetPayload<{
  include: {
    items: true
  }
}>

export type State = z.infer<typeof StateSchema>
export type Status = z.infer<typeof StatusSchema>
export type RequestType = z.infer<typeof RequestTypeSchema>
export type Role = z.infer<typeof RoleSchema>
export type UserType = z.infer<typeof UserTypeSchema>
export type EventType = z.infer<typeof EventTypeSchema>
export type OrderStatus = z.infer<typeof OrderStatusSchema>

export interface StateObject<T> extends Object {
  data: T | null
  error: ApplicationError | null
  loading: boolean
}

export interface AppState {
  currentUser: StateObject<User>
}

export const actions = {
  currentUser: {
    loading: 'SET_CURRENT_USER_LOADING',
    error: 'SET_CURRENT_USER_ERROR',
    data: 'SET_CURRENT_USER_DATA'
  },
}
export type Action =
  | { type: typeof actions.currentUser.loading; payload: boolean }
  | { type: typeof actions.currentUser.error; payload: ApplicationError | null }
  | { type: typeof actions.currentUser.data; payload: User }

export type AppContextType = {
  state: AppState;
  dispatch: Dispatch<Action>;
};

export const emptyState = {
  data: null,
  error: null,
  loading: false,
};
export const initialState: AppState = {
  currentUser: emptyState,
};
export type ReducerState = typeof initialState;

export const Schemas = {
  UserCreateInputObjectSchema,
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
  OrderCreateInputObjectSchema,
  MenuCreateInputObjectSchema,
  ShiftCreateOneSchema,
}
