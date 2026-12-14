import { ApiError } from "next/dist/server/api-utils";
import { organizationRepository } from "../../infrastructure/persistance/organization.persistance";

export async function createOrganization(name:string,createdBy:string){
    if(!name){
        throw new ApiError(404,"Name is required to create an organization");
    }
    return await organizationRepository.create({name,createdBy});
}