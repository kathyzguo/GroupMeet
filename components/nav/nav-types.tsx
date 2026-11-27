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

export type TopBarProps = {
  email: string | undefined;
};

export type Tab = "events" | "friends" | "calendar";