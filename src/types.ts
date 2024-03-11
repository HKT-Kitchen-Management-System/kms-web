import { z } from "zod";
import {
  UserCreateOneSchema,
  MealCreateOneSchema,
  UserDeleteOneSchema,
  UserUpdateOneSchema
} from "../prisma/generated/schemas"
import ApplicationError from "./error";


export type UserCreateOneInput = z.infer<typeof UserCreateOneSchema>;
export type CreateUserData = UserCreateOneInput['data'];
export type MealArtistData = Pick<CreateUserData, 'firstName' | 'lastName' | 'specialty' | 'picture' | 'internationalPhone' | 'email'>;
export type UserDeleteOneInput = z.infer<typeof UserDeleteOneSchema>;
export type UserUpdateOneInput = z.infer<typeof UserUpdateOneSchema>;
export type UserUpdateOneData = UserUpdateOneInput['data'];

export {
  UserDeleteOneSchema,
  MealCreateOneSchema,
  UserUpdateOneSchema,
  UserCreateOneSchema
}
