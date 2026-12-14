export const organizationSelect = {
  id : true,               
  name :true,
  createdBy:true,
  createdAt:true,       
  updateAt :true,
  creator:{
    select:{
        id:true,
        email:true,
        username:true
    }
  }
}

