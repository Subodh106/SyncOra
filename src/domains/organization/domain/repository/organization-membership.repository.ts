import { organization } from "@/generated/prisma/client";
import { inputOrganizationMemberShip, organizationMemberShipResponse } from "../types/organization-membership.types";

export interface OrganizationMemberShipReporistory{
    create(input:any):Promise<organizationMemberShipResponse>;
    findById(id:string):Promise<organizationMemberShipResponse|null>
    findByUserId(id:string):Promise<organizationMemberShipResponse|null>
    deleteAll():Promise<void>;
    deleteById(id:string):Promise<void>;
}