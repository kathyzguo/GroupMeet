import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { InfoIcon } from "lucide-react";
import { FetchDataSteps } from "@/components/tutorial/fetch-data-steps";
import { Suspense } from "react";
import Events from "@/components/dashboard-pages/events";

export default function DashboardPage() {
  return (
    <div className="flex-1 w-full flex flex-col gap-12">
      <Events events = {
        [{id: "023984230948", 
          name: "ifojweofj",
          description: null,
          start_time: "jewiofjwioefj",
          location: null,
          type: "GROUP"}]
      }/>
    </div>
  );
}