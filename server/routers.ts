import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { getSubjectsByYear, getSubjectById, getAllProjects, getProjectById, getPortfolioInfo } from "./db";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Routers para portfólio
  portfolio: router({
    // Obter informações do portfólio
    getInfo: publicProcedure.query(async () => {
      const info = await getPortfolioInfo();
      return info;
    }),

    // Obter matérias de um ano específico
    getSubjectsByYear: publicProcedure
      .input(z.object({ year: z.number() }))
      .query(async ({ input }) => {
        const subjectsList = await getSubjectsByYear(input.year);
        return subjectsList;
      }),

    // Obter detalhes de uma matéria específica
    getSubjectById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const subject = await getSubjectById(input.id);
        return subject;
      }),

    // Obter todos os projetos
    getAllProjects: publicProcedure.query(async () => {
      const projectsList = await getAllProjects();
      return projectsList;
    }),

    // Obter detalhes de um projeto específico
    getProjectById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const project = await getProjectById(input.id);
        return project;
      }),
  }),
});

export type AppRouter = typeof appRouter;
