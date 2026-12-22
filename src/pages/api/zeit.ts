// Ergebnis der beendeten Terminumfrage aus D1 (Binding DB, siehe wrangler.jsonc).
// Nur lesend, neue Stimmen werden nicht mehr angenommen. Sobald die Stimmen gelöscht
// sind, können diese Datei und das Binding entfallen.
import type { APIRoute } from 'astro'
import { env } from 'cloudflare:workers'

export const prerender = false

export const GET: APIRoute = async () => {
  const stand = await env.DB.prepare(
    `SELECT COUNT(*) AS stimmen, COALESCE(SUM(montag), 0) AS montag,
      COALESCE(SUM(dienstag), 0) AS dienstag, COALESCE(SUM(freitag), 0) AS freitag FROM stimmen`,
  ).first()
  return Response.json(stand)
}
