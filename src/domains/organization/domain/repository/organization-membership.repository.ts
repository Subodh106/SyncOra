import { inputOrganizationMemberShip, organizationMemberShipResponse } from "../types/organization-membership.types";

export interface OrganizationMemberShipRepository {
    create(input:inputOrganizationMemberShip):Promise<organizationMemberShipResponse>;
    findById(id:string):Promise<organizationMemberShipResponse|null>
    findByUserId(id:string):Promise<organizationMemberShipResponse|null>
    deleteAll():Promise<void>;
    deleteById(id:string):Promise<void>;
}

export type OrganizationMemberShipReporistory = OrganizationMemberShipRepository;