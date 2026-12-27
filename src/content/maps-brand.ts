export interface BrandRow {
  readonly term: string;
  readonly value: string;
}

export interface BrandColour {
  readonly name: string;
  readonly light: string;
  readonly dark: string;
  readonly use: string;
}

export interface BrandFile {
  readonly name: string;
  readonly href: string;
  readonly note: string;
}

export interface BrandChapter {
  readonly id: string;
  readonly label: string;
  readonly heading: string;
  readonly lead: string;
  readonly rules: readonly string[];
}

export const MAPS_BRAND = {
  path: "/brand/maps",
  markdownPath: "/brand/maps.html.md",
  assets: "/brand/maps",
  title: "MyPreflight Maps brandbook",
  description:
    "How MyPreflight Maps looks and sounds: its name and logo, the pin, the runway, colours, type, the map, preview pictures, interface and words, with the files.",
  eyebrow: "Brandbook",
  heading: "How MyPreflight Maps looks and sounds",
  lead: "MyPreflight Maps is one full-screen map of airports, free and open to anyone. This page holds what makes it recognisable, from the pin on a home screen to the picture under a shared link.",
  outlineLabel: "On this page",
  coverLabel: "The end of runway 33 at Warsaw Chopin, the picture MyPreflight Maps opens with",
  rightsNote: "The MyPreflight name, the logo and these files are not under an open licence. All rights are reserved.",
  previewCard: {
    path: "/brand/maps/preview.jpg",
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: "MyPreflight Maps, airport maps for flight simulation, beside the end of runway 33 at Warsaw Chopin.",
  },
} as const;

export const IDEA: BrandChapter = {
  id: "idea",
  label: "The idea",
  heading: "The airport does the talking",
  lead: "Someone opens Maps to see an airport. Everything around the drawing stays quiet, so the airport is what they read first and what they remember.",
  rules: [
    "Maps belongs to MyPreflight: the same indigo, the same type, the same plain words. Precise, professional, dependable.",
    "Three things are its own: the pin, the runway, and the ground colours of the map.",
    "Every airport shown is a real one, drawn from its real data. Nothing is made up to fill a picture.",
    "Where this page says nothing, the rules of MyPreflight apply.",
  ],
};

export const NAME: BrandChapter = {
  id: "name",
  label: "Name and logo",
  heading: "One wordmark, set the same way everywhere",
  lead: 'The name is written in lowercase with "preflight" in bold, and Maps follows in a lighter gray. It is live text in Noto Sans, never a picture. In small places the pin stands to its left and is the only indigo beside it.',
  rules: [
    "The name is Gray 700 on light and white on dark. Maps is Gray 500 on light and Gray 400 on dark.",
    "Large, as on the splash, the wordmark stands alone. On a preview picture and a slide it has the pin.",
    'In the app the pin stands alone, inside the search bar, which says "Search MyPreflight Maps".',
    "The pin is 1.6 times as tall as the type size, and the gap is 0.45 times the type size.",
    "Leave free space of half the pin's height on every side.",
    "The smallest logo has 16 px type. Below that, use the pin alone.",
  ],
};

export const NAME_FORMS: readonly BrandRow[] = [
  { term: "In a sentence, a title or alt text", value: "MyPreflight Maps" },
  { term: "In the logo", value: 'mypreflight Maps, with only "preflight" in bold' },
  { term: "Under the icon on a home screen", value: "Maps" },
  { term: "Its address", value: "maps.mypreflight.io" },
  { term: "The drawing of an airport", value: "MyPreflight Map, without the s" },
];

export const LOGO_GROUNDS = [
  { ground: "#ffffff", name: "#374151", suffix: "#6b7280", label: "On white" },
  { ground: "#111827", name: "#ffffff", suffix: "#9ca3af", label: "On Gray 900" },
  { ground: "#dfe5e4", name: "#374151", suffix: "#6b7280", label: "On the map's land" },
] as const;

export const LOGO_MISTAKES = [
  { kind: "indigo", label: "Don't colour the name. The pin carries the indigo." },
  { kind: "bold", label: "Don't set the whole name in bold." },
  { kind: "split", label: "Don't push Maps away from the name." },
  { kind: "mark", label: "Don't use the Tracker app's mark in place of the pin." },
] as const;

export const PIN: BrandChapter = {
  id: "pin",
  label: "The pin",
  heading: "A map pin with the MyPreflight mark inside",
  lead: "The pin tells Maps apart from the Tracker app at a glance. The Tracker app is the indigo mark on pale gray. Maps is a white pin on indigo.",
  rules: [
    "On an icon the pin is white, the tile is Indigo 500, and the mark inside is the same indigo.",
    "On a page or a picture the pin itself is Indigo 500 and the mark is white.",
    "On an icon the pin stands in the middle and takes about 70% of the tile's height, so it never comes near the edge.",
    "Below 48 px use the favicon file: the same pin, larger in its tile.",
    "The pin is the logo, never a marker. On the map, airports have icons of their own.",
    "No gradients, no shadows, no outlines, no other colours.",
  ],
};

export const RUNWAY: BrandChapter = {
  id: "runway",
  label: "The runway",
  heading: "Runway 33 at Warsaw Chopin opens the app on a phone or tablet",
  lead: "The splash is the end of a real runway, with its number in red and the grass, aprons and taxiways around it. Warsaw is one of the airports the map was first worked out on.",
  rules: [
    "It fills the whole screen, in light and dark, with the runway end near the middle so any screen can crop it.",
    "The name stands at the bottom left, clear of the runway and its number.",
    "A computer has no splash: it shows the search bar straight away, and the map comes up behind it.",
    "A page without a map, such as Page not found, stands on the same runway with its message on a card.",
    "The site's own preview picture shows it too.",
    "Don't redraw it with another airport, tilt it or put anything else on the runway.",
  ],
};

export const COLOUR: BrandChapter = {
  id: "colour",
  label: "Colour",
  heading: "One indigo, gray words and the colours of the ground",
  lead: "Indigo marks the pin and what you can press. Words are gray. Everything else is ground: land, grass, concrete and asphalt, muted so a red runway number stands out.",
  rules: [
    "Indigo covers at most a tenth of a screen or a picture.",
    "Red belongs to runway numbers. It is never a decoration, and an error always comes with words.",
    "White text goes on Indigo 600 or on the red, never on Indigo 500: it reaches only 3.85:1 there.",
    "Light and dark are equals. The app follows the device until someone picks one.",
  ],
};

export const BRAND_COLOURS: readonly BrandColour[] = [
  { name: "Indigo 500", light: "#6875f5", dark: "#6875f5", use: "The pin, the icon tile, the focus ring" },
  {
    name: "Indigo 600",
    light: "#5850ec",
    dark: "#5850ec",
    use: "The one main button, the plate behind the code on a preview picture",
  },
  { name: "Name", light: "#374151", dark: "#ffffff", use: "The name in the logo and body text" },
  { name: "Maps", light: "#6b7280", dark: "#9ca3af", use: "The word Maps in the logo" },
];

export const GROUND_COLOURS: readonly BrandColour[] = [
  { name: "Land", light: "#dfe5e4", dark: "#0d121c", use: "Everything outside the airport" },
  { name: "Airport", light: "#eef1f5", dark: "#1a2332", use: "The ground inside its boundary" },
  { name: "Apron", light: "#d3deea", dark: "#263449", use: "Where aircraft park" },
  { name: "Taxiway", light: "#8fa9b9", dark: "#4d6176", use: "Taxiways, with round corners" },
  { name: "Runway", light: "#2f3338", dark: "#05070b", use: "The darkest thing in the picture" },
  { name: "Paint", light: "#ffffff", dark: "#e5e7eb", use: "Centre line and threshold" },
  {
    name: "Runway number",
    light: "#a61b22",
    dark: "#a61b22",
    use: "The red oval, with white figures and a white edge",
  },
];

export const TYPE: BrandChapter = {
  id: "type",
  label: "Type",
  heading: "Noto Sans for words, Roboto Mono for codes",
  lead: "Two typefaces, the same two as the rest of MyPreflight. Anything a pilot would read out letter by letter is in Roboto Mono, so codes line up in a list.",
  rules: [
    "Noto Sans in 400 and 700. The interface also uses 600 for an airport's name.",
    "Roboto Mono in 500 for airport codes and counts, in 700 for runway numbers and the code on a preview picture.",
    "Write codes in capitals, ICAO first, then a middle dot, then IATA. A preview picture shows the ICAO code alone.",
    "Sentence case for every label and heading. Only codes are in capitals.",
  ],
};

export const TYPE_SAMPLES = [
  { kind: "heading", sample: "Warsaw Chopin", use: "Noto Sans 700, an airport's name" },
  { kind: "code", sample: "EPWA · WAW", use: "Roboto Mono 500, its codes" },
  { kind: "body", sample: "2 runways, 6 terminals, 132 stands", use: "Noto Sans 400, everything else" },
] as const;

export const MAP: BrandChapter = {
  id: "map",
  label: "The map",
  heading: "Drawn like a printed chart, not like a satellite photo",
  lead: "The map in the app is MyPreflight Map, the same drawing the Tracker app uses. Its look is changed there first and copied here, so the two never drift apart.",
  rules: [
    "The basemap is pale gray in light and near black in dark, with few labels, so the airport is the only thing with contrast.",
    "Every airport has its own icon, never grouped. The shape is its type: a ring with a filled centre for an international hub, a filled circle for a commercial airport, a small ring for a local one, a diamond for business jets. The busiest are larger.",
    "Icons are gray, in the ink of the map. Only the one under the pointer turns indigo.",
    "Codes come first, names closer in, and then the drawing takes over from the icon.",
    "Gates are off until someone turns them on.",
    "The map always says it is for simulation only, and credits OpenStreetMap contributors.",
  ],
};

export const DRAWINGS: readonly BrandRow[] = [
  {
    term: "The full drawing",
    value: "In the app and in any screenshot: every stand, taxiway name and holding position.",
  },
  {
    term: "The simple drawing",
    value:
      "On the splash and the preview pictures: boundary, aprons, taxiways, terminals and runways, drawn wider so they read when small.",
  },
];

export const PREVIEWS: BrandChapter = {
  id: "previews",
  label: "Preview pictures",
  heading: "Every airport has its own picture when its link is shared",
  lead: "Paste an airport's address into Discord and this is what appears: its ICAO code, its name and its own runways on the ground colours of the splash. A chat shows the picture at about a third of its size, so every word is set large. The build draws them all, so nobody draws one by hand.",
  rules: [
    "The logo at the top left, the words below it at the bottom left, the airport on the right with north up.",
    "The ICAO code only, white on an indigo plate. The IATA code is in the link's title.",
    "The city is left out when the airport's name already says it.",
    "Always the light colours, because the picture lands on pages we don't control.",
    "Runway numbers are as large as the airport has room for. One that would cover another moves along its runway, or is left out.",
    "No credit line and no simulation notice: the picture is an illustration, and the page it opens has both.",
    "An airport that can't be drawn shows the site's own picture instead of a half-finished one.",
  ],
};

export const PREVIEW_EXAMPLES = [
  { file: "preview-epwa.avif", airport: "Warsaw Chopin" },
  { file: "preview-eddf.avif", airport: "Frankfurt Rhein/Main" },
  { file: "preview-kjfk.avif", airport: "New York JFK" },
  { file: "preview-lpma.avif", airport: "Madeira Cristiano Ronaldo" },
  { file: "preview-vhhh.avif", airport: "Hong Kong Intl" },
  { file: "preview-egll.avif", airport: "London Heathrow" },
] as const;

export const PREVIEW_MEASURES: readonly BrandRow[] = [
  { term: "Size", value: "1200 × 630 px, JPEG" },
  { term: "Words", value: "A column 568 px wide, 56 px from the left edge" },
  { term: "Code", value: "Roboto Mono 700, 150 px, white on an Indigo 600 plate 172 px tall with 18 px corners" },
  { term: "Name", value: "Noto Sans 700, 84 px, or the largest size that fits without breaking a word" },
  { term: "Place", value: "Noto Sans 400, 40 px" },
  { term: "Logo", value: "64 px pin, 40 px name" },
  { term: "Runway numbers", value: "Roboto Mono 700, 31 px, down to 22 px at a dense airport" },
  { term: "Airport", value: "Runways and aprons fit a box of 420 × 498 px" },
];

export const INTERFACE: BrandChapter = {
  id: "interface",
  label: "Interface",
  heading: "One search bar, and the map keeps the rest",
  lead: "The search bar, with the pin in it, stands at the top: at the left on a computer, across the screen on a phone. An open airport has a card, under the search on a computer and as a sheet at the bottom of a phone, where a thumb reaches it. Nothing else floats over the map except the filters, the zoom, the switch between globe and flat, the theme, the credits, the way to sign in to MyPreflight and, while the map is turned, the compass.",
  rules: [
    "Everything over the map is flat: white or Gray 900, a 1 px border, no shadow.",
    "Shapes are round. The search bar, the buttons and the zoom have fully round ends, the card and the sheet have corners of 26 to 28 px, and the boxes in them 16 px.",
    "Anything pressed is at least 44 px tall on a touch screen.",
    "What the map shows is switched with large boxes, each with its count. One that is on is tinted indigo and ticked.",
    "On a phone the map fades into the bar above it, which has the colour of the sheet, in a browser and on a home screen alike.",
    "The compass needle is gray, because red belongs to runway numbers.",
    "An airport's card has underlined tabs. Everything in Info is laid out the same way: an icon, a bold title and its value underneath. A title holds no value and no middle dot.",
    "On a phone a half circle on the sheet's edge hides it. It stands in one line with the round buttons above it and is as wide.",
    "One indigo button at most. Sign in to mypreflight, at the top right, is a quiet one, with the name set as in the logo.",
    "The icon fades out as the drawing fades in, over 300 ms. With reduced motion on, it just changes.",
    "Every control shows a focus ring and can be reached with the keyboard.",
  ],
};

export const WORDS: BrandChapter = {
  id: "words",
  label: "Words",
  heading: "Say what is on the map, and stop",
  lead: "Maps speaks like the rest of MyPreflight: calm, exact and short. It never sounds like a tool for real flying.",
  rules: [
    'Name the airport and count what it has. A number says more than "detailed".',
    "Call it a map for flight simulation. Never suggest real-world navigation.",
    "An error says what happened and what to do next.",
    "No em dashes and no superlatives. An exclamation mark only in the bold first line of a Discord post.",
    "Changelog entries and Discord posts show the real app or a real preview picture, one change at a time. Their slides carry the Maps logo at the top left.",
  ],
};

export const WORDING = [
  { avoid: "Explore stunning, highly detailed airports!", write: "Airport maps for flight simulation." },
  { avoid: "Error 404", write: "No page in MyPreflight Maps matches this address. Check the link, or go to the map." },
  {
    avoid: "The ultimate chart replacement for pilots",
    write: "Runways, taxiways, terminals, stands and gates, drawn like a printed chart.",
  },
] as const;

export const FILES: BrandChapter = {
  id: "files",
  label: "Files",
  heading: "Take the files from here",
  lead: "These are the files the app itself uses. Set the name in Noto Sans beside the pin instead of looking for a picture of the whole logo.",
  rules: [],
};

export const BRAND_FILES: readonly BrandFile[] = [
  { name: "Pin", href: "/brand/maps/pin.svg", note: "SVG, for pages and pictures" },
  { name: "Icon", href: "/brand/maps/icon.svg", note: "SVG, the full tile" },
  { name: "Icon, 512 px", href: "/brand/maps/icon-512.png", note: "PNG" },
  { name: "Favicon", href: "/brand/maps/favicon.svg", note: "SVG, below 48 px" },
  { name: "Runway, light", href: "/brand/maps/runway-light.svg", note: "SVG, square" },
  { name: "Runway, dark", href: "/brand/maps/runway-dark.svg", note: "SVG, square" },
  { name: "Site preview picture", href: "/brand/maps/preview.jpg", note: "JPEG, 1200 × 630 px" },
];

export const CHAPTERS: readonly BrandChapter[] = [
  IDEA,
  NAME,
  PIN,
  RUNWAY,
  COLOUR,
  TYPE,
  MAP,
  PREVIEWS,
  INTERFACE,
  WORDS,
  FILES,
];
