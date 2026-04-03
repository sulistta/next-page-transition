export type SiteNavigationItem = {
  label: string;
  href: string;
};

export const SITE_NAVIGATION: SiteNavigationItem[] = [
  {
    label: "HOME",
    href: "/codex",
  },
  {
    label: "ABOUT",
    href: "/codex/about",
  },
  {
    label: "CONTACT",
    href: "/codex/contact",
  },
] as const;
