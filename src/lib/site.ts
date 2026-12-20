// Addresses the pages share, and the two sections of Markdown pages: the
// Guide (src/content/guide), for people using the app, and Developers
// (src/content/developers), for scripts, agents and the library.
export const GITHUB = "https://github.com/peterheb/piquito";
export const LIBRARY = "https://github.com/peterheb/libpiquito";
export const SERVER = "https://github.com/peterheb/piquito-server";
export const DISCORD = "https://discord.gg/FuusfrrDSW";
export const PLAY =
  "https://play.google.com/store/apps/details?id=net.pktito.app";
export const APPSTORE = "https://apps.apple.com/app/id6829990587";
export const MSSTORE = "https://apps.microsoft.com/detail/9MW58B2T1ZVW";

export const SECTIONS = {
  guide: { title: "Guide" },
  developers: { title: "Developers" },
} as const;
export type Section = keyof typeof SECTIONS;

// The systems Piquito runs on, for Get Piquito on the home page and the
// Download page (components/Get.astro): what each needs, its app store's
// badge, and the files this site serves for it, the app's and piquito-cli's
// alone (/download/<key> is the
// Worker's redirect to the release's file). The Mac App Store's listing is
// the iPhone app's, one App Store record for both.
export type Badge = {
  href: string;
  img: string;
  alt: string;
  width: number;
  height: number;
  play?: boolean;
};
export type Platform = {
  id: string;
  name: string;
  needs: string;
  kind?: string;
  store?: Badge;
  files?: { label: string; href: string }[];
  cli?: { label: string; href: string }[];
};
export const PLATFORMS: Platform[] = [
  {
    id: "mac",
    name: "Mac",
    needs: "Apple silicon, macOS 12 or later",
    kind: "Disk image (.dmg)",
    store: {
      href: APPSTORE,
      img: "/mac-app-store-badge.svg",
      alt: "Download on the Mac App Store",
      width: 156,
      height: 40,
    },
    files: [{ label: "Apple silicon", href: "/download/macos" }],
    cli: [{ label: "Apple silicon", href: "/download/cli-macos" }],
  },
  {
    id: "windows",
    name: "Windows",
    needs: "Windows 10 or 11",
    kind: "Installer (.exe)",
    store: {
      href: MSSTORE,
      img: "/ms-store-badge.svg",
      alt: "Download from the Microsoft Store",
      width: 161,
      height: 44,
    },
    files: [
      { label: "Intel and AMD", href: "/download/windows" },
      { label: "Arm", href: "/download/windows-arm64" },
    ],
    cli: [
      { label: "Intel and AMD", href: "/download/cli-windows" },
      { label: "Arm", href: "/download/cli-windows-arm64" },
    ],
  },
  {
    id: "linux",
    name: "Linux",
    needs: "Ubuntu 22.04, Debian 12, or later",
    kind: "Package (.deb)",
    files: [
      { label: "Intel and AMD", href: "/download/linux-deb" },
      { label: "Arm", href: "/download/linux-deb-arm64" },
    ],
    cli: [
      { label: "Intel and AMD", href: "/download/cli-linux" },
      { label: "Arm", href: "/download/cli-linux-arm64" },
    ],
  },
  {
    id: "iphone",
    name: "iPhone and iPad",
    needs: "iOS and iPadOS 18 or later",
    store: {
      href: APPSTORE,
      img: "/app-store-badge.svg",
      alt: "Download on the App Store",
      width: 120,
      height: 40,
    },
  },
  {
    id: "android",
    name: "Android",
    needs: "Android 10 or later",
    store: {
      href: PLAY,
      img: "/google-play-badge.png",
      alt: "Get it on Google Play",
      width: 646,
      height: 250,
      play: true,
    },
  },
];
