// Addresses the pages share, and the two sections of Markdown pages: the
// Guide (src/content/guide), for people using the app, and Developers
// (src/content/developers), for scripts, agents and the library.
export const GITHUB = "https://github.com/peterheb/piquito";
export const LIBRARY = "https://github.com/peterheb/libpiquito";
export const PLAY =
  "https://play.google.com/store/apps/details?id=net.pktito.app";
export const APPSTORE = "https://apps.apple.com/app/id6829990587";
export const MSSTORE = "https://apps.microsoft.com/detail/9MW58B2T1ZVW";

export const SECTIONS = {
  guide: { title: "Guide" },
  developers: { title: "Developers" },
} as const;
export type Section = keyof typeof SECTIONS;
