import { defineConfig } from "drizzle-kit";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql", // ✅ define o banco como PostgreSQL
  dbCredentials: {
    url: process.env.DATABASE_URL!, // ✅ pega a variável do .env
  },
});
