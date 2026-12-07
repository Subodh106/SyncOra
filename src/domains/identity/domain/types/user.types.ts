export type userResponse={
    id:string;
    name:string;
    email:string;
    createdAt:Date;
    updatedAt:Date
}

export type inputUser ={
    email:string;
    name:string;
    passwordHash:string
}