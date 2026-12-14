import { Prisma } from "@/generated/prisma/client";

export const userSelect = {
  id: true,
  username:true,
  email: true,
  createdAt: true,
  updatedAt: true,
} 

export type UserResponse = Prisma.usersGetPayload<{
  select: typeof userSelect;
}>;

export const hashAndEmailSelect = {
  id:true,
  email:true,
  passwordHash:true,
} satisfies Prisma.usersSelect

export type hashAndEmail = Prisma.usersGetPayload<{
  select:typeof hashAndEmailSelect
}>