import { readFile } from "node:fs/promises";
import type { APIRoute } from "astro";
import { publications } from "../../../lib/research";

// Keep papers outside public/ so draft attachments aren't copied into the build.
export async function getStaticPaths() {
  return (await publications(true))
    .filter(entry => entry.data.paper)
    .map(entry => ({ params: { id: entry.id } }));
}

export const GET: APIRoute = async ({ params }) => {
  const pdf = await readFile(`src/papers/${params.id}.pdf`);
  return new Response(new Uint8Array(pdf), { headers: { "Content-Type": "application/pdf" } });
};
