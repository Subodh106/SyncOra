import { ApiError } from "next/dist/server/api-utils";
import { organizationRepository } from "../../infrastructure/persistance/organization.persistance";
import { userRepository } from "@/domains/identity/infrastructure/persistance/user-persistance";
import { organizationMemberShipRepository } from "../../infrastructure/persistance/organization-membership.persistance";

export async function createOrganization(name:string,createdBy:string){
    if(!name){
        throw new ApiError(404,"Name is required to create an organization");
    }
    const isOrgExist = await organizationRepository.findByOrganizationName(name);
    if(isOrgExist){
        throw new ApiError(409,"Organization with this name is already exist");
    }
    const isUserHaveOrganization = await organizationRepository.findByCreatedBy(createdBy);
    if(isUserHaveOrganization){
        throw new ApiError(409,"User can't have multiple organization");
    }
    const isUserAlreadyOrganziationMember = await organizationMemberShipRepository.findByUserId(createdBy);
    if(isUserAlreadyOrganziationMember){
        throw new ApiError(409,"User can't be in multiple organization");
    }
    return await organizationRepository.create({name,createdBy});
}

export async function getAllOrganization(){
    return await organizationRepository.findAll();
}