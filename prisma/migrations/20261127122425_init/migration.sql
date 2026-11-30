-- CreateEnum
CREATE TYPE "FeedbackType" AS ENUM ('BUG', 'FEATURE_REQUEST', 'IMPROVEMENT', 'COMPLIMENT', 'QUESTION', 'ACCESSIBILITY', 'PERFORMANCE', 'DESIGN', 'USABILITY', 'OTHER');

-- CreateEnum
CREATE TYPE "Severity" AS ENUM ('CRITICAL', 'HIGH', 'MEDIUM', 'LOW');

-- CreateEnum
CREATE TYPE "Priority" AS ENUM ('URGENT', 'HIGH', 'MEDIUM', 'LOW');

-- CreateEnum
CREATE TYPE "FeedbackStatus" AS ENUM ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'DUPLICATE', 'WONT_FIX');

-- CreateEnum
CREATE TYPE "DeviceType" AS ENUM ('DESKTOP', 'MOBILE', 'TABLET');

-- CreateEnum
CREATE TYPE "VoteType" AS ENUM ('UPVOTE', 'DOWNVOTE');

-- CreateTable
CREATE TABLE "ui_feedback" (
    "id" TEXT NOT NULL,
    "userName" TEXT,
    "userEmail" TEXT,
    "userRole" TEXT,
    "pageUrl" TEXT,
    "componentName" TEXT,
    "browserInfo" TEXT,
    "deviceType" "DeviceType",
    "screenResolution" TEXT,
    "feedbackType" "FeedbackType" NOT NULL,
    "severity" "Severity",
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "stepsToReproduce" TEXT,
    "expectedBehavior" TEXT,
    "actualBehavior" TEXT,
    "usabilityRating" INTEGER,
    "designRating" INTEGER,
    "performanceRating" INTEGER,
    "overallRating" INTEGER,
    "tags" TEXT[],
    "priority" "Priority",
    "attachmentUrls" TEXT[],
    "status" "FeedbackStatus" NOT NULL DEFAULT 'OPEN',
    "assignedTo" TEXT,
    "resolution" TEXT,
    "resolvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ui_feedback_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "feedback_responses" (
    "id" TEXT NOT NULL,
    "feedbackId" TEXT NOT NULL,
    "authorName" TEXT,
    "authorEmail" TEXT,
    "authorRole" TEXT,
    "response" TEXT NOT NULL,
    "isInternal" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "feedback_responses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "feedback_votes" (
    "id" TEXT NOT NULL,
    "feedbackId" TEXT NOT NULL,
    "voterEmail" TEXT,
    "voteType" "VoteType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "feedback_votes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "registrations" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "companyName" TEXT,
    "jobTitle" TEXT,
    "mobileNumber" TEXT,
    "officePhone" TEXT,
    "email" TEXT,
    "website" TEXT,
    "officeAddress" TEXT,
    "country" TEXT,
    "industry" TEXT,
    "sourceEvent" TEXT,
    "followUpDate" TEXT,
    "followUp" BOOLEAN NOT NULL DEFAULT false,
    "comment" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "registrations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "service_feedback" (
    "id" TEXT NOT NULL,
    "customerName" TEXT,
    "companyName" TEXT,
    "contactInfo" TEXT,
    "serviceDate" TEXT NOT NULL,
    "serviceType" TEXT[],
    "serviceTypeOther" TEXT,
    "easeOfOrdering" INTEGER NOT NULL,
    "orderProcessingAccuracy" INTEGER NOT NULL,
    "orderChannelKnowledge" INTEGER NOT NULL,
    "serviceTimeliness" INTEGER NOT NULL,
    "orderAccuracy" INTEGER NOT NULL,
    "productQuality" INTEGER NOT NULL,
    "quantityAccuracy" INTEGER NOT NULL,
    "staffProfessionalism" INTEGER NOT NULL,
    "responsiveness" INTEGER NOT NULL,
    "overallSatisfaction" INTEGER NOT NULL,
    "priceCompetitiveness" INTEGER NOT NULL,
    "stockAvailability" INTEGER NOT NULL,
    "technicalInstruction" INTEGER NOT NULL,
    "mostLiked" TEXT,
    "overallExperience" TEXT,
    "expectationsMet" TEXT,
    "improvementAreas" TEXT,
    "issuesExperienced" TEXT,
    "wouldRecommend" TEXT,
    "additionalServices" TEXT,
    "futureExpectations" TEXT,
    "serviceQualityRecommendations" TEXT,
    "followUpRequested" BOOLEAN NOT NULL DEFAULT false,
    "preferredContactMethod" TEXT,
    "preferredContactOther" TEXT,
    "submissionDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "service_feedback_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "feedback" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT,
    "subject" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "rating" INTEGER,
    "status" TEXT NOT NULL DEFAULT 'open',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "feedback_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "feedback_votes_feedbackId_voterEmail_key" ON "feedback_votes"("feedbackId", "voterEmail");

-- CreateIndex
CREATE UNIQUE INDEX "registrations_email_key" ON "registrations"("email");

-- AddForeignKey
ALTER TABLE "feedback_responses" ADD CONSTRAINT "feedback_responses_feedbackId_fkey" FOREIGN KEY ("feedbackId") REFERENCES "ui_feedback"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "feedback_votes" ADD CONSTRAINT "feedback_votes_feedbackId_fkey" FOREIGN KEY ("feedbackId") REFERENCES "ui_feedback"("id") ON DELETE CASCADE ON UPDATE CASCADE;
