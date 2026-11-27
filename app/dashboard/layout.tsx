import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import type {SidebarGroup} from "@/components/nav/nav_types"
import GroupSidebar from "@/components/nav/group-sidebar";

async function SidebarLoader() {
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

export default async function DashboardLayout({children}: {children: React.ReactNode}) {

  return (
    <div className="flex h-screen">
      <Suspense fallback={<aside className="w-20 shrink-0 bg-muted animate-pulse" />}>
        <SidebarLoader />
      </Suspense>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}