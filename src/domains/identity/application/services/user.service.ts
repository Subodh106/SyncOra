
export async function registerUser(email:string,username:string,password:string){
    try {
        
    } catch (error:any) {
        throw new ApiError(500,error.message);
    }
}