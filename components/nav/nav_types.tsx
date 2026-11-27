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