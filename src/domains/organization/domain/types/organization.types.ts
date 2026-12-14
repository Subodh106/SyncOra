export type inputOrganization ={
    name:string,
    createdBy:string
}

export type organizationResponse = {
  id : String                 
  name : String
  createdBy:String
  createdAt:Date        
  updateAt :Date
  creator:{ 
    id: string,
    email: string,
    username: string, 
 }
}