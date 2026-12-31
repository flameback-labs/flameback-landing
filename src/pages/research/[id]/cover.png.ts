import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import type { APIRoute } from "astro";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import { formatDate, publications, type Publication } from "../../../lib/research";

export async function getStaticPaths() {
  return (await publications(true)).map(entry => ({
    params: { id: entry.id }, props: { data: entry.data },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { title, date, category } = props.data as Publication["data"];
  const require = createRequire(import.meta.url);
  const [font, logo] = await Promise.all([
    readFile(require.resolve("@fontsource/inter/files/inter-latin-600-normal.woff2")),
    readFile("public/assets/lockup-small-light.png"),
  ]);
  const svg = await satori({
    type: "div",
    props: {
      style: {
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        boxSizing: "border-box", width: 1200, height: 630, backgroundColor: "#FAF9F6", color: "#0E0E12",
        padding: 65, borderBottom: "14px solid #9E1124", fontFamily: "Inter",
      },
      children: [
        { type: "img", props: { src: `data:image/png;base64,${logo.toString("base64")}`, width: 286, height: 70 } },
        { type: "div", props: { children: title, style: {
          width: 1000, textWrap: "balance", fontSize: title.length > 92 ? 52 : title.length > 54 ? 64 : 78,
          lineHeight: 1.12, letterSpacing: "-0.035em", lineClamp: 4,
        } } },
        { type: "div", props: { children: `Research   /   ${category}   /   ${formatDate(date)}`,
          style: { fontSize: 28, color: "#9E1124" } } },
      ],
    },
  }, { width: 1200, height: 630, fonts: [{ name: "Inter", data: font, weight: 600 }] });
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), {
    headers: { "Content-Type": "image/png" },
  });
};
