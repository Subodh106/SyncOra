import { inputOrganization, organizationResponse } from "../types/organization.types";

export interface OrganizationRepository{
  create (data:inputOrganization):Promise<organizationResponse>;
  findById(id:string):Promise<organizationResponse|null>;
  findAll():Promise<organizationResponse[]>;
  findByCreated(createdBy:string):Promise<organizationResponse[]>;
  deleteAll():Promise<void>;
  deleteById(id:string):Promise<void>;
}