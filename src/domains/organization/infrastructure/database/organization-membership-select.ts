import { organizationSelect } from "./organization-select";

export const organizationMemberShipSelect = {
    id: true,
    userId: true,
    role: true,
    organizationId: true,
    organization: 
        {
            select: {
                id: true,
                name: true,
                createdBy: true,
                createdAt: true,
                updateAt: true,
                creator: {
                    select: {
                        id: true,
                        email: true,
                        username: true
                    }
                }
            }
        }
}