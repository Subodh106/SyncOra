import { inputInviationCreate, invitationResponse } from "../types/invitation.types";

export interface InvitationRepository {
    createInvitation(data:inputInviationCreate):Promise<invitationResponse>;
    hasPendingOrganizationInvitation(organizationId:string, invitedTo:string):Promise<boolean>;
}