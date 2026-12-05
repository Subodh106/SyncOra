import { prisma } from "@/infrastructure/database/prisma";
import type { NewUser, User } from "../domain/entity/user";
import type { UserRepository } from "../domain/repositories/user-repository";

function toUser(
  user: { id: string; email: string | null; username: string | null } | null,
): User | null {
  if (!user?.email || !user.username) return null;
  return { id: user.id, email: user.email, username: user.username };
}

export class PrismaUserRepository implements UserRepository {
  async findByIdentifier(
    identifier: string,
  ): Promise<(User & { passwordHash: string | null }) | null> {
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: identifier }, { username: identifier }],
      },
      select: {
        id: true,
        email: true,
        username: true,
        passwordHash: true,
      },
    });

    const identity = toUser(user);
    if (!user || !identity) return null;
    return { ...identity, passwordHash: user.passwordHash };
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, username: true },
    });

    return toUser(user);
  }

  async findByUsername(username: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { username },
      select: { id: true, email: true, username: true },
    });

    return toUser(user);
  }

  async create(input: NewUser): Promise<User> {
    const user = await prisma.user.create({
      data: {
        email: input.email,
        username: input.username,
        name: input.username,
        passwordHash: input.passwordHash,
      },
      select: { id: true, email: true, username: true },
    });
    const identity = toUser(user);
    if (!identity) throw new Error("Created identity is missing its email or username.");
    return identity;
  }
}

export function user(){
  create: async(input:NewUser)=>{
    const user = await prisma.user.create({
      data:{
        email:input.email,
        username:input.username,
        passwordHash:input.passwordHash,
        name:input.username
      }
    })
  }
}
