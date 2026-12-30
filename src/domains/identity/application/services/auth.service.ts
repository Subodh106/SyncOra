import { ApiError } from "../../../../../shared/api/api-error";
import { userResponse } from "../../domain/types/user.types";
import { userRepository } from "../../infrastructure/persistance/user-persistance";
import { checkPassword } from "../use-case/check-password";
import hashPassword from "../use-case/hash-password";

export async function registerUser(email: string, username: string, password: string):Promise<userResponse> {
  if (!email || !username || !password) {
    throw new ApiError(400, "Email, name, and password are required");
  }

  const isEmailExist = await userRepository.findByEmail(email);
  if (isEmailExist) {
    throw new ApiError(409, "Email already exists!");
  }
  const passwordHash = await hashPassword(password); 
  const createdUser =  await userRepository.create({ email, username, passwordHash });
  await userRepository.createActiveUserContext(createdUser.id);
  return createdUser;
}   

export async function loginUser(email:string,password:string):Promise<userResponse>{
  if(!email || !password){
    throw new ApiError(400,"Email , password are required");
  }
  const isEmailExist = await userRepository.findByEmail(email);
  if(!isEmailExist){
    throw new ApiError(404,"User doesn't exist!");
  }
  const HashByEmail = await userRepository.findHashByEmail(email);
  if(!HashByEmail?.passwordHash){
    throw new ApiError(400,"User is invalid!")    
  }
  const isPasswordCorrect = await checkPassword(password, HashByEmail.passwordHash)
  if(!isPasswordCorrect){
    throw new ApiError(401,"Invalid credentails!")
  }
  await userRepository.createActiveUserContext(isEmailExist.id);
  return isEmailExist;
}