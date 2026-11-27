/* For Sidebar */
export type SidebarGroup = {
  id: string;
  name: string;
  icon_url: string | null;
};

export type GroupSidebarProps = {
  groups: SidebarGroup[];
  createHref?: string;
  joinHref?: string
};

/* For Topbar */
export type TopBarProps = {
  email: string | undefined;
};

/* For Sidebar Events */
export type Tab = "events" | "friends" | "calendar";