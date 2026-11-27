import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import type {SidebarGroup} from "@/components/nav/nav-types"
import GroupSidebar from "@/components/nav/group-sidebar";
import TopBar from "@/components/nav/user-topbar";
import EventSidebar from "@/components/nav/event-sidebar"

async function SideBarLoader() {
  const supabase = await createClient();

  const { data: rows, error } = await supabase
    .from("groups")
    .select("id, name, image_path")
    .order("name");

  if (error) console.error(error);

  const groups: SidebarGroup[] = (rows ?? []).map((g) => ({
    id: g.id,
    name: g.name,
    icon_url: g.image_path
      ? supabase.storage.from("Images").getPublicUrl(g.image_path).data.publicUrl
      : null,
  }));

  return <GroupSidebar groups={groups} />;
}

async function TopBarLoader() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  return <TopBar email={user?.email} />
}

export default async function DashboardLayout({children}: {children: React.ReactNode}) {

  return (
    <div className="flex h-screen">
      <Suspense fallback={<aside className="w-20 shrink-0 bg-muted animate-pulse" />}>
        <SideBarLoader />
      </Suspense>
      <EventSidebar />
      <Suspense fallback={<aside className="w-20 shrink-0 bg-muted animate-pulse" />}>
        <TopBarLoader />
      </Suspense>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}