import { pgTable, serial, text, timestamp, varchar, integer, jsonb } from "drizzle-orm/pg-core";

/**
 * Core user table backing auth flow.
 */
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: varchar("role", { length: 20 }).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Tabela de matérias do portfólio acadêmico
 */
export const subjects = pgTable("subjects", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  professor: varchar("professor", { length: 255 }).notNull(),
  year: integer("year").notNull(),
  description: text("description"),
  content: text("content"),
  projects: text("projects"),
  technologies: text("technologies"),
  competencies: text("competencies"),
  links: text("links"),
  order: integer("order").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

export type Subject = typeof subjects.$inferSelect;
export type InsertSubject = typeof subjects.$inferInsert;

/**
 * Tabela de projetos do portfólio
 */
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  image: varchar("image", { length: 500 }),
  technologies: text("technologies"),
  githubLink: varchar("githubLink", { length: 500 }),
  demoLink: varchar("demoLink", { length: 500 }),
  videoLink: varchar("videoLink", { length: 500 }),
  order: integer("order").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

export type Project = typeof projects.$inferSelect;
export type InsertProject = typeof projects.$inferInsert;

/**
 * Tabela de informações do portfólio
 */
export const portfolioInfo = pgTable("portfolioInfo", {
  id: serial("id").primaryKey(),
  studentName: varchar("studentName", { length: 255 }),
  studentEmail: varchar("studentEmail", { length: 320 }),
  studentPhone: varchar("studentPhone", { length: 20 }),
  studentPhoto: varchar("studentPhoto", { length: 500 }),
  aboutMe: text("aboutMe"),
  academicTrajectory: text("academicTrajectory"),
  professionalObjectives: text("professionalObjectives"),
  linkedinUrl: varchar("linkedinUrl", { length: 500 }),
  githubUrl: varchar("githubUrl", { length: 500 }),
  inspirationalQuote: text("inspirationalQuote"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

export type PortfolioInfo = typeof portfolioInfo.$inferSelect;
export type InsertPortfolioInfo = typeof portfolioInfo.$inferInsert;