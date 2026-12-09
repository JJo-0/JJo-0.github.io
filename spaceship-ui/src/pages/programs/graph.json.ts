import type { APIRoute } from 'astro';
import { getPublishedProgrammeGraph } from '@/lib/programs';

export const GET: APIRoute = () => new Response(JSON.stringify(getPublishedProgrammeGraph()), {
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
});
