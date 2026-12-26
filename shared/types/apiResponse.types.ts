export type apiResponseType<T> = {
    success:boolean,
    status:number,
    message:string,
    data:T
}