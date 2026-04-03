export type SiteNavigationItem = {
  label: string;
  href: string;
};

export const SITE_NAVIGATION: SiteNavigationItem[] = [
  {
    label: "HOME",
    href: "/",
  },
  {
    label: "ABOUT",
    href: "/about",
  },
  {
    label: "CONTACT",
    href: "/contact",
  },
] as const;

