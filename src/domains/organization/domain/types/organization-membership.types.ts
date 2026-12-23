import { organizationResponse } from "./organization.types";
import type { Roles } from "@/generated/prisma/enums";

export type inputOrganizationMemberShip = {
    userId:string;
    role:Roles;
    organizationId:string; 
}

export type organizationMemberShipResponse = {
    id:string;
    userId:string;
    role:Roles;
    organizationId:string;
    createdAt:Date;
    updateAt:Date;
    organization:organizationResponse;
}