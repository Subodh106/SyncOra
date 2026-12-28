import {
  activeUserContextType,
  activeUserContextUpdate,
  hashAndEmail,
  inputUser,
  userResponse,
} from "../types/user.types";

export interface UserRepository{
  create (data:inputUser):Promise<userResponse>;
  findById(id:string):Promise<userResponse|null>;
  findByEmail(email:string):Promise<userResponse|null>;
  findHashByEmail(email:string):Promise<hashAndEmail|null>
  findAll(search:string|null):Promise<userResponse[]>;
  deleteAll():Promise<void>;
  deleteById(id:string):Promise<void>;
  createActiveUserContext(userId:string):Promise<void>;
  updateActiveUserContext(userId:string,data:activeUserContextUpdate):Promise<void>;
  findActiveUserContextByUserId(userId:string):Promise<activeUserContextType|null>;
}