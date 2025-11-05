import { pgTable, serial, varchar, text, timestamp, integer, unique } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const portfolioInfo = pgTable("portfolioInfo", {
	id: serial().primaryKey().notNull(),
	studentName: varchar({ length: 255 }),
	studentEmail: varchar({ length: 320 }),
	studentPhone: varchar({ length: 20 }),
	studentPhoto: varchar({ length: 500 }),
	aboutMe: text(),
	academicTrajectory: text(),
	professionalObjectives: text(),
	linkedinUrl: varchar({ length: 500 }),
	githubUrl: varchar({ length: 500 }),
	inspirationalQuote: text(),
	createdAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
});

export const projects = pgTable("projects", {
	id: serial().primaryKey().notNull(),
	title: varchar({ length: 255 }).notNull(),
	description: text(),
	image: varchar({ length: 500 }),
	technologies: text(),
	githubLink: varchar({ length: 500 }),
	demoLink: varchar({ length: 500 }),
	videoLink: varchar({ length: 500 }),
	order: integer().default(0),
	createdAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
});

export const subjects = pgTable("subjects", {
	id: serial().primaryKey().notNull(),
	name: varchar({ length: 255 }).notNull(),
	professor: varchar({ length: 255 }).notNull(),
	year: integer().notNull(),
	description: text(),
	content: text(),
	projects: text(),
	technologies: text(),
	competencies: text(),
	links: text(),
	order: integer().default(0),
	createdAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
});

export const users = pgTable("users", {
	id: serial().primaryKey().notNull(),
	openId: varchar({ length: 64 }).notNull(),
	name: text(),
	email: varchar({ length: 320 }),
	loginMethod: varchar({ length: 64 }),
	role: varchar({ length: 20 }).default('user').notNull(),
	createdAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
	lastSignedIn: timestamp({ mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("users_openId_unique").on(table.openId),
]);
