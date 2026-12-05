import type { UserRepository } from "../../domain/repositories/user-repository";
import { hashPassword } from "../services/password.service";

export class RegistrationError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "RegistrationError";
  }
}

export async function registerUser(
  input: { email: string; username: string; password: string },
  users: UserRepository,
) {
  const email = input.email.trim().toLowerCase();
  const username = input.username.trim().toLowerCase();

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new RegistrationError("Enter a valid email address.", 400);
  }
  if (!/^[a-z0-9_]{3,32}$/.test(username)) {
    throw new RegistrationError(
      "Username must be 3-32 characters and contain only letters, numbers, and underscores.",
      400,
    );
  }
  if (input.password.length < 8 || input.password.length > 128) {
    throw new RegistrationError("Password must be 8-128 characters.", 400);
  }

  if (await users.findByEmail(email)) {
    throw new RegistrationError("An account with this email already exists.", 409);
  }
  if (await users.findByUsername(username)) {
    throw new RegistrationError("This username is already taken.", 409);
  }

  return users.create({
    email,
    username,
    passwordHash: await hashPassword(input.password),
  });
}
