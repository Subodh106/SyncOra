import { authorizeOrganization } from "@/domains/organization/application/services/organization-authorizaion.service";
import { userRepository } from "@/domains/identity/infrastructure/persistance/user-persistance";
import { organizationMemberShipRepository } from "@/domains/organization/infrastructure/persistance/organization-membership.persistance";
import { ApiError } from "../../../../../shared/api/api-error";
import { InvitationType, InviteStatus } from "@/generated/prisma/enums";
import { invitationRepository } from "../../infrastructure/persistance/invitation-persistance";

export async function inviteUser(
  invitedBy: string,
  invitedTo: string,
  organizationId: string,
  invitationType: InvitationType,
) {
  const membership = await authorizeOrganization(invitedBy, organizationId, "INVITE_MEMBER");

  if (invitedBy === invitedTo) {
    throw new ApiError(409, "You cannot invite yourself");
  }

  const invitee = await userRepository.findById(invitedTo);
  if (!invitee) {
    throw new ApiError(404, "User not found");
  }

  if (membership) {
    throw new ApiError(409, "User is already a member of an organization");
  }

  if (
    invitationType === InvitationType.ORGANIZATION &&
    await invitationRepository.hasPendingOrganizationInvitation(organizationId, invitedTo)
  ) {
    throw new ApiError(409, "An invitation for this user is already pending");
  }

  return invitationRepository.createInvitation({
    invitedBy,
    invitedTo,
    organizationId,
    status: InviteStatus.PENDING,
    invitationType,
  });
}