import type { APIRoute } from 'astro';
import { constructs } from '../lib/report.js';

export const prerender = true;

// The landing's verdict explorer fetches this on first use. Only the fields the
// explorer renders; the report itself keeps the full rows.
export const GET: APIRoute = () => {
  const rows = constructs.map((row) => ({
    id: row.id,
    label: row.label,
    use: row.use,
    verdict: row.verdict,
    reason: row.reason,
    code: row.code,
    note: row.note,
    batch: row.batch,
  }));

  return new Response(JSON.stringify(rows), {
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
};
