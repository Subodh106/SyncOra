export type loginUserType = {
    email:string,
    password:string
}

export type registerUserType = {
    email:string,
    username:string,
    password:string
}

export type authError = {
    message:string,
    status:number,
    success:boolean
}

export type authResponse<T> = {
    success:boolean,
    status:number,
    message:string,
    data:T
}