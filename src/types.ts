import { Prisma, User } from "@prisma/client";
import { Dispatch } from "react";
import ApplicationError from "./error";

export type PossibleMeals = Prisma.MealGetPayload<{
  include: {
    mealArtists: true
  }
}>


export type UserFindManyResult = Prisma.OrderGetPayload<{}>

export type OrderWithMenuOptionsAndShifts = Prisma.OrderGetPayload<{
  include: {
    customer: true,
    event: true,
    MenuOptionPositions: true,
    selectedMenus: {
      include: {
        items: {
          include: {
            mealArtists: true,
            MealPosition: true
          }
        },
        request: true
      }
    },
    menuOptions: {
      include: {
        items: {
          include: {
            mealArtists: true,
            MealPosition: true
          }
        },
        request: true
      }
    },
    shifts: {
      include: {
        request: true,
        event: true,
        mealArtist: {
          include: {
            meals: {
              include: {
                mealArtists: true
              }
            }
          }
        },
      }
    },
  }
}>

export type UserListSummary = Prisma.UserGetPayload<{
}>


export type MealArtist = Prisma.UserGetPayload<{
  include: {
    meals: true,
    shifts: true,
  },
}>

export type MenuWithItems = Prisma.MenuGetPayload<{
  include: {
    items: {
      include: {
        mealArtists: true
      }
    },
    MealPosition: true
  }
}>

export type Shift = Prisma.ShiftGetPayload<{
  include: {
    request: true,
    mealArtist: true,
    order: true,
  }
}>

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
