import { ApiError } from "../../../../../shared/api-error";
import { userRepository } from "../../infrastructure/persistance/user-persistance";
import { hashPassowrd } from "../use-case/hash-password";

export async function registerUser(email: string, name: string, password: string) {
  try {
    if (!email || !name || !password) {
      throw new ApiError(400, "Email, name, and password are required");
    }

    const passwordHash = hashPassowrd(password);
    return await userRepository.create({ email, name, passwordHash });
  } catch (error: unknown) {
    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(500, "Internal server error");
  }
}
