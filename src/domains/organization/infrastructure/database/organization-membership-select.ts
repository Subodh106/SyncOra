import { organizationSelect } from "./organization-select";

export const organizationMemberShipSelect = {
  id: true,
  userId: true,
  role: true,
  organizationId: true,
  createdAt: true,
  updateAt: true,
  organization: {
    select: organizationSelect,
  },
};