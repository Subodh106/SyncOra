class ApiError extends Error{
    readonly success=false;
    readonly status:number;
    readonly data?:any
    readonly header:Record<string,string>;
    constructor(status:number,message:string,headers?:Record<string,string>){
        super(
            message
        );
        this.status=status;
        this.message=message;
        this.header={
            "content-type":"application/json",...headers
    },
    Error.captureStackTrace(this,this.constructor);
}
}