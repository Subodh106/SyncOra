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
    console.log("after email check ")
    const passwordHash= await hashPassowrd(password);
    const user =  await userRepository.create({ email, name, passwordHash });

    console.log(user)
    return user;
  } catch (error: unknown) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, "Internal server error");
  }
}
