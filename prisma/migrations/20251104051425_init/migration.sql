-- CreateTable
CREATE TABLE "user" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "role" TEXT NOT NULL DEFAULT 'REVIEWER',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT
);

-- CreateTable
CREATE TABLE "Pet" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "species" TEXT NOT NULL DEFAULT 'dog',
    "breed" TEXT,
    "sex" TEXT NOT NULL DEFAULT 'unknown',
    "size" TEXT,
    "weightKg" DECIMAL,
    "photo" TEXT,
    "description" TEXT,
    "healthNote" TEXT,
    "sterilized" BOOLEAN,
    "vaccinated" BOOLEAN,
    "microchipped" BOOLEAN,
    "rescuedAt" DATETIME,
    "adoptedAt" DATETIME,
    "status" TEXT NOT NULL DEFAULT 'available',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "deletedAt" DATETIME
);

-- CreateTable
CREATE TABLE "Photo" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "petId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "alt" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Photo_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Applicant" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "birthDate" DATETIME,
    "gender" TEXT NOT NULL DEFAULT 'undisclosed',
    "maritalStatus" TEXT NOT NULL DEFAULT 'undisclosed',
    "instagram" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "AdoptionApplication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "petId" TEXT,
    "petNamePreference" TEXT,
    "applicantId" TEXT NOT NULL,
    "consentPrivacy" BOOLEAN NOT NULL DEFAULT false,
    "consentPrivacyAt" DATETIME,
    "consentProcessStep1" BOOLEAN NOT NULL DEFAULT false,
    "consentProcessStep1At" DATETIME,
    "consentProcessStep2" BOOLEAN NOT NULL DEFAULT false,
    "consentProcessStep2At" DATETIME,
    "finalDeclaration" BOOLEAN NOT NULL DEFAULT false,
    "finalDeclarationAt" DATETIME,
    "pickupAvailability" TEXT NOT NULL DEFAULT 'yes',
    "pickupNote" TEXT,
    "householdCount" INTEGER NOT NULL,
    "householdChangePlan" TEXT NOT NULL DEFAULT 'no',
    "householdChangeNote" TEXT,
    "householdDescription" TEXT NOT NULL,
    "householdConsensus" TEXT NOT NULL,
    "primaryCaregiver" TEXT NOT NULL,
    "cohabitingAnimalsNote" TEXT NOT NULL,
    "pastAnimalExperience" TEXT NOT NULL,
    "separationReasonOther" TEXT,
    "dwellingType" TEXT NOT NULL,
    "tenureType" TEXT NOT NULL,
    "petPolicy" TEXT NOT NULL,
    "stayPlan" TEXT NOT NULL,
    "isolationSpaceNote" TEXT,
    "motivation" TEXT NOT NULL,
    "deliberationDuration" TEXT NOT NULL,
    "awayHoursMin" INTEGER,
    "awayHoursMax" INTEGER,
    "awayHoursNote" TEXT NOT NULL,
    "walkFrequency" TEXT NOT NULL,
    "walkFrequencyNote" TEXT,
    "careBudgetMonthly" TEXT NOT NULL,
    "careBudgetNote" TEXT,
    "neighborConflictPlan" TEXT NOT NULL,
    "hierarchyConflictPlan" TEXT NOT NULL,
    "carePlan" TEXT NOT NULL,
    "additionalMessage" TEXT,
    "adoptOtherIfRecommended" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "reviewedAt" DATETIME,
    "decidedAt" DATETIME,
    "decidedBy" TEXT,
    "decisionNote" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "deletedAt" DATETIME,
    CONSTRAINT "AdoptionApplication_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "AdoptionApplication_applicantId_fkey" FOREIGN KEY ("applicantId") REFERENCES "Applicant" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AppOffLeashPlace" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "applicationId" TEXT NOT NULL,
    "place" TEXT NOT NULL,
    CONSTRAINT "AppOffLeashPlace_applicationId_fkey" FOREIGN KEY ("applicationId") REFERENCES "AdoptionApplication" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AppSeparationReason" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "applicationId" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    CONSTRAINT "AppSeparationReason_applicationId_fkey" FOREIGN KEY ("applicationId") REFERENCES "AdoptionApplication" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ApplicationMedia" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "applicationId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "byteSize" INTEGER,
    "checksum" TEXT,
    "alt" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ApplicationMedia_applicationId_fkey" FOREIGN KEY ("applicationId") REFERENCES "AdoptionApplication" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "session" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "expiresAt" DATETIME NOT NULL,
    "token" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,
    CONSTRAINT "session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "account" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" DATETIME,
    "refreshTokenExpiresAt" DATETIME,
    "scope" TEXT,
    "password" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "verification" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");

-- CreateIndex
CREATE INDEX "user_role_idx" ON "user"("role");

-- CreateIndex
CREATE INDEX "Pet_name_idx" ON "Pet"("name");

-- CreateIndex
CREATE INDEX "Pet_status_updatedAt_idx" ON "Pet"("status", "updatedAt");

-- CreateIndex
CREATE INDEX "Pet_species_breed_idx" ON "Pet"("species", "breed");

-- CreateIndex
CREATE INDEX "Photo_petId_order_idx" ON "Photo"("petId", "order");

-- CreateIndex
CREATE UNIQUE INDEX "Applicant_email_key" ON "Applicant"("email");

-- CreateIndex
CREATE INDEX "Applicant_name_idx" ON "Applicant"("name");

-- CreateIndex
CREATE INDEX "Applicant_phone_idx" ON "Applicant"("phone");

-- CreateIndex
CREATE INDEX "AdoptionApplication_petId_idx" ON "AdoptionApplication"("petId");

-- CreateIndex
CREATE INDEX "AdoptionApplication_status_createdAt_idx" ON "AdoptionApplication"("status", "createdAt");

-- CreateIndex
CREATE INDEX "AdoptionApplication_applicantId_idx" ON "AdoptionApplication"("applicantId");

-- CreateIndex
CREATE INDEX "AdoptionApplication_createdAt_idx" ON "AdoptionApplication"("createdAt");

-- CreateIndex
CREATE INDEX "AppOffLeashPlace_applicationId_idx" ON "AppOffLeashPlace"("applicationId");

-- CreateIndex
CREATE UNIQUE INDEX "AppOffLeashPlace_applicationId_place_key" ON "AppOffLeashPlace"("applicationId", "place");

-- CreateIndex
CREATE INDEX "AppSeparationReason_applicationId_idx" ON "AppSeparationReason"("applicationId");

-- CreateIndex
CREATE UNIQUE INDEX "AppSeparationReason_applicationId_reason_key" ON "AppSeparationReason"("applicationId", "reason");

-- CreateIndex
CREATE INDEX "ApplicationMedia_applicationId_order_idx" ON "ApplicationMedia"("applicationId", "order");

-- CreateIndex
CREATE UNIQUE INDEX "session_token_key" ON "session"("token");

-- CreateIndex
CREATE UNIQUE INDEX "account_providerId_accountId_key" ON "account"("providerId", "accountId");
