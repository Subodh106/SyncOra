import { Prisma } from "@/generated/prisma/client";

export const userSelect = {
  id: true,
  username:true,
  email: true,
  createdAt: true,
  updatedAt: true,
} 

// export type UserResponse = Prisma.UserGetPayload<{
//   select: typeof userSelect;
// }>;

export const hashAndEmailSelect = {
  id:true,
  email:true,
  passwordHash:true,
} satisfies Prisma.UserSelect

export type hashAndEmail = Prisma.UserGetPayload<{
  select:typeof hashAndEmailSelect
}>