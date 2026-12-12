export type userResponse={
    id:string;
    username:string;
    email:string;
    createdAt:Date;
    updatedAt:Date
}

export type inputUser ={
    username:string;
    email:string;
    passwordHash:string;
}

export type hashAndEmail = {
    id:string;
    email:string,
    passwordHash:string
}

export type loginUserType = {
    email:string,
    password:string
}

export type registerUserType = {
    email:string,
    username:string,
    password:string
}