export type inputOrganization ={
    name:string,
    createdBy:string
}

export type organizationResponse = {
  id : string                 
  name : string
  createdBy:string
  createdAt:Date        
  updateAt :Date
  creator:{ 
    id: string,
    email: string,
    username: string, 
 }
}