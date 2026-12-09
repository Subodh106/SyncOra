export type userResponse={
    id:string;
    name:string;
    email:string;
    createdAt:Date;
    updatedAt:Date
}

export type inputUser ={
    name:string;
    email:string;
    passwordHash:string;
}

export type hashAndEmail = {
    id:string;
    email:string,
    passwordHash:string
}