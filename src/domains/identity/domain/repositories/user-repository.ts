import type { NewUser, User } from "../entity/user";

export interface UserRepository {
  findByIdentifier(
    identifier: string,
  ): Promise<(User & { passwordHash: string | null }) | null>;
  findByEmail(email: string): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  create(input: NewUser): Promise<User>;
}