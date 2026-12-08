import type { UserRepository } from "../../domain/repositories/user-repository";
import { verifyPassword } from "../services/password.service";

export async function authenticateUser(
  input: { identifier: string; password: string },
  users: UserRepository,
) {
  const identifier = input.identifier.trim().toLowerCase();
  if (
    !identifier ||
    identifier.length > 254 ||
    !input.password ||
    input.password.length > 128
  ) {
    return null;
  }
}
//   const user = await users.findById(identifier);
//   if (
//     !user?.passwordHash ||
//     !(await verifyPassword(input.password, user.passwordHash))
//   ) {
//     return null;
//   }

//   return { id: user.id, email: user.email, username: user.username };
// }
