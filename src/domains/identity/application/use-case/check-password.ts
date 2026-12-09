import bcrypt from "bcryptjs";

export function checkPassword(plainPassword:string,hashPassword:string){
    return bcrypt.compare(plainPassword,hashPassword)
}