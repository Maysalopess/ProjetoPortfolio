CREATE TABLE `portfolioInfo` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentName` varchar(255),
	`studentEmail` varchar(320),
	`studentPhone` varchar(20),
	`studentPhoto` varchar(500),
	`aboutMe` text,
	`academicTrajectory` text,
	`professionalObjectives` text,
	`linkedinUrl` varchar(500),
	`githubUrl` varchar(500),
	`inspirationalQuote` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `portfolioInfo_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `projects` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`image` varchar(500),
	`technologies` text,
	`githubLink` varchar(500),
	`demoLink` varchar(500),
	`videoLink` varchar(500),
	`order` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `projects_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `subjects` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`professor` varchar(255) NOT NULL,
	`year` int NOT NULL,
	`description` text,
	`content` text,
	`projects` text,
	`technologies` text,
	`competencies` text,
	`links` text,
	`order` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `subjects_id` PRIMARY KEY(`id`)
);
