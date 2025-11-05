CREATE TABLE "portfolioInfo" (
	"id" serial PRIMARY KEY NOT NULL,
	"studentName" varchar(255),
	"studentEmail" varchar(320),
	"studentPhone" varchar(20),
	"studentPhoto" varchar(500),
	"aboutMe" text,
	"academicTrajectory" text,
	"professionalObjectives" text,
	"linkedinUrl" varchar(500),
	"githubUrl" varchar(500),
	"inspirationalQuote" text,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "projects" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" text,
	"image" varchar(500),
	"technologies" text,
	"githubLink" varchar(500),
	"demoLink" varchar(500),
	"videoLink" varchar(500),
	"order" integer DEFAULT 0,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "subjects" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"professor" varchar(255) NOT NULL,
	"year" integer NOT NULL,
	"description" text,
	"content" text,
	"projects" text,
	"technologies" text,
	"competencies" text,
	"links" text,
	"order" integer DEFAULT 0,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"openId" varchar(64) NOT NULL,
	"name" text,
	"email" varchar(320),
	"loginMethod" varchar(64),
	"role" varchar(20) DEFAULT 'user' NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	"lastSignedIn" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_openId_unique" UNIQUE("openId")
);
