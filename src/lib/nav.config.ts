export type NavItem = {
  label: string;
  path: string;
  episode: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/", episode: "EP.01" },
  { label: "About", path: "/about", episode: "EP.02" },
  { label: "Projects", path: "/projects", episode: "EP.03" },
  { label: "Blog", path: "/blog", episode: "EP.04" },
  { label: "Contact", path: "/contact", episode: "EP.05" },
  { label: "Sandbox", path: "/sandbox", episode: "EP.06" },
];

if (process.env.NODE_ENV !== "production") {
  console.log("NAV_ITEMS", NAV_ITEMS);
}
