import { inputUser, userResponse } from "../types/user.types";

export interface UserRepository{
  create (data:inputUser):Promise<userResponse>;
  findById(id:string):Promise<userResponse>;
  findByEmail(id:string):Promise<userResponse>;
  findAll():Promise<userResponse[]>;
  deleteAll():Promise<void>;
  deleteById(id:string):Promise<void>;
}