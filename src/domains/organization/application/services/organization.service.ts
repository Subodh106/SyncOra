import { ApiError } from "../../../../../shared/api/api-error";
import { organizationRepository } from "../../infrastructure/persistance/organization.persistance";
import { organizationMemberShipRepository } from "../../infrastructure/persistance/organization-membership.persistance";
import { Roles } from "@/generated/prisma/enums";
import { userRepository } from "@/domains/identity/infrastructure/persistance/user-persistance";

export async function createOrganization(name:string,createdBy:string){
    if(!name){
        throw new ApiError(404,"Name is required to create an organization");
    }
    const isOrgExist = await organizationRepository.findByOrganizationName(name);
    if(isOrgExist){
        throw new ApiError(409,"Organization with this name is already exist");
    }
    const isUserHaveOrganization = await organizationRepository.findByCreatedBy(createdBy);
    if(isUserHaveOrganization.length!=0){
        throw new ApiError(409,"User can't have multiple organization");
    }
    const isUserAlreadyOrganziationMember = await organizationMemberShipRepository.findByUserId(createdBy);
    if(isUserAlreadyOrganziationMember){
        throw new ApiError(409,"User can't be in multiple organization");
    }
    const organization = await organizationRepository.create({name,createdBy});
    const membership = await organizationMemberShipRepository.create({
        userId: createdBy,
        organizationId: organization.id,
        role: Roles.ADMIN,
    });
    await userRepository.updateActiveUserContext(createdBy, {
        activeOrganizationMemberShipId: membership.id,
        activeWorkspaceMemberShipId: null,
        activeProjectMemberShipId: null,
    });
    return organization;
}

export async function getAllOrganization(){
    return await organizationRepository.findAll();
}