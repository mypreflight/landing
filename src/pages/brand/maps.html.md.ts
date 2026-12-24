import type { APIRoute } from "astro";
import {
  BRAND_COLOURS,
  BRAND_FILES,
  type BrandChapter,
  type BrandColour,
  type BrandRow,
  CHAPTERS,
  COLOUR,
  DRAWINGS,
  FILES,
  GROUND_COLOURS,
  MAP,
  MAPS_BRAND,
  NAME,
  NAME_FORMS,
  PREVIEW_MEASURES,
  PREVIEWS,
  WORDING,
  WORDS,
} from "../../content/maps-brand";

const rows = (items: readonly BrandRow[]): string => items.map((row) => `- **${row.term}**: ${row.value}`).join("\n");

const colours = (title: string, items: readonly BrandColour[]): string =>
  [
    `### ${title}`,
    "",
    "| Name | Light | Dark | Use |",
    "| --- | --- | --- | --- |",
    ...items.map((colour) => `| ${colour.name} | \`${colour.light}\` | \`${colour.dark}\` | ${colour.use} |`),
  ].join("\n");

const details = (site: URL | undefined): Map<BrandChapter, string[]> =>
  new Map([
    [NAME, [rows(NAME_FORMS)]],
    [COLOUR, [colours("Brand", BRAND_COLOURS), colours("Ground", GROUND_COLOURS)]],
    [MAP, [rows(DRAWINGS)]],
    [PREVIEWS, [rows(PREVIEW_MEASURES)]],
    [WORDS, [WORDING.map((pair) => `- Instead of "${pair.avoid}" write "${pair.write}"`).join("\n")]],
    [
      FILES,
      [
        BRAND_FILES.map((file) => `- [${file.name}](${new URL(file.href, site).href}): ${file.note}`).join("\n"),
        MAPS_BRAND.rightsNote,
      ],
    ],
  ]);

export const GET: APIRoute = ({ site }) => {
  const detailsOf = details(site);
  const blocks = [
    `# ${MAPS_BRAND.title}`,
    `> ${MAPS_BRAND.description}`,
    MAPS_BRAND.lead,
    ...CHAPTERS.flatMap((chapter) => [
      `## ${chapter.heading}`,
      chapter.lead,
      ...(detailsOf.get(chapter) ?? []),
      ...(chapter.rules.length > 0 ? [chapter.rules.map((rule) => `- ${rule}`).join("\n")] : []),
    ]),
  ];

  return new Response(`${blocks.join("\n\n")}\n`, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
