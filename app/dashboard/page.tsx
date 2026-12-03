import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { InfoIcon } from "lucide-react";
import { FetchDataSteps } from "@/components/tutorial/fetch-data-steps";
import { Suspense } from "react";
import Events from "@/components/dashboard-pages/events";
import type {EventItem} from "@/components/dashboard-pages/page-types";

async function EventLoader() {
  const supabase = await createClient();

  const { data: rows, error } = await supabase
    .from("events")
    .select("id, name, description, start_time, end_time, location, tags, type, group_id, created_by")
    .order("start_time");

  if (error) console.error(error);

  const events: EventItem[] = (rows ?? []).map((e) => ({
    id: e.id,
    name: e.name,
    description: e.description,
    start_time: e.start_time,
    end_time: e.end_time,
    location: e.location,
    tags: e.tags,
    type: e.type,
    group_id: e.group_id,
    created_by: e.created_by}));

  return <Events events = {events}/>
}

export default function DashboardPage() {
  return (
    <div className="flex-1 w-full flex flex-col gap-12">
      <Suspense fallback={<aside className="w-20 shrink-0 bg-muted animate-pulse" />}>
        <EventLoader />
      </Suspense>
    </div>
  );
}