import { prisma } from "@/infrastructure/database/prisma"
import { NewUser, User } from "../../domain/entity/user"

function toUser(
  user: { id: string; email: string | null; username: string | null } | null,
): User | null {
  if (!user?.email || !user.username) return null;
  return { id: user.id, email: user.email, username: user.username };
}


export function user(){
  create: async(input:NewUser):Promise<User>=>{
    const user = await prisma.user.create({
      data:{
        email:input.email,
        username:input.username,
        passwordHash:input.passwordHash,
        name:input.username
      }
    })
    const identity = toUser(user);
    if(!identity) throw new Error("Created identity is missing its email or username.");
    return identity;
}
    findAll : async()=>{
        const user= await prisma.user.findMany();
        console.log(user);
    }
}
