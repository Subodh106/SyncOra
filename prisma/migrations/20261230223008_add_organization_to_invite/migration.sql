-- Add nullable organization context so existing invitations remain valid.
ALTER TABLE "invite" ADD COLUMN "organizationId" TEXT;

CREATE INDEX "invite_organizationId_idx" ON "invite"("organizationId");

ALTER TABLE "invite"
ADD CONSTRAINT "invite_organizationId_fkey"
FOREIGN KEY ("organizationId") REFERENCES "organization"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
