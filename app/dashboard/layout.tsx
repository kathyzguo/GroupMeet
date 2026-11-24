import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import GroupSidebar from "@/components/nav/group-sidebar";

export default async function DashboardLayout({children}: {children: React.ReactNode}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: groups } = await supabase
    .from("groups")
    .select("id, name, icon_url")
    .order("name");

  return (
    <div className="flex h-screen">
      <GroupSidebar groups={groups ?? []} />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}