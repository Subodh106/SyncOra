import { inputOrganization, organizationResponse } from "../types/organization.types";

export interface OrganizationRepository{
  create (data:inputOrganization):Promise<organizationResponse>;
  findById(id:string):Promise<organizationResponse|null>;
  findAll():Promise<organizationResponse[]>;
  findByCreatedBy(createdBy:string):Promise<organizationResponse[]>;
  findByOrganizationName(name:string):Promise<organizationResponse|null>;
  deleteAll():Promise<void>;
  deleteById(id:string):Promise<void>;
}