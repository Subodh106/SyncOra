import { inputOrganizationMemberShip, organizationMemberShipResponse } from "../types/organization-membership.types";

export interface OrganizationMemberShipReporistory{
    create(input:any):Promise<any>;
    findById(id:string):Promise<organizationMemberShipResponse>
    findByUserId(id:string):Promise<organizationMemberShipResponse>
    deleteAll():Promise<void>;
    deleteById(id:string):Promise<void>;
}