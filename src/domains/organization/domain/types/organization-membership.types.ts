import { organizationResponse } from "./organization.types";

export type inputOrganizationMemberShip={
    userId:string;
    role:string
    organizationId:string; 
}



export type organizationMemberShipResponse={
    id:string;
    userId:string;
    role:string
    organizationId:string;
    organization:organizationResponse[];
}