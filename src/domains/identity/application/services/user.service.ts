import { ApiError } from "../../../../../shared/api-error";
import { userRepository } from "../../infrastructure/persistance/user-persistance";
import  hashPassowrd  from "../use-case/hash-password";

export async function registerUser(email: string, name: string, password: string) {
  try {
    if (!email || !name || !password) {
      throw new ApiError(400, "Email, name, and password are required").toResponse();
    }
    const isEmailExist = await userRepository.findByEmail(email);
    if(isEmailExist){
        throw new ApiError(409,"Email Already exist!");
    }
    const passwordHash= await hashPassowrd(password);
    return  await userRepository.create({ email, name, passwordHash });
  } catch (error: unknown) {
    console.log(error)
    throw new ApiError(500, "Internal server error",error);
  }
}
