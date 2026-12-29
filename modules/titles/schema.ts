import { z } from "zod";

export const searchParamsSchema = z.object({
  query: z.string().trim().min(1).max(100),
  page: z.coerce.number().int().min(1).max(500).default(1),
});

export const tmdbSearchResponseSchema = z.object({
  page: z.number(),
  total_pages: z.number(),
  results: z.array(
    z.object({
      id: z.number(),
      media_type: z.string(),
      title: z.string().optional(),
      name: z.string().optional(),
      poster_path: z.string().nullable().optional(),
      release_date: z.string().optional(),
      first_air_date: z.string().optional(),
    }),
  ),
});
