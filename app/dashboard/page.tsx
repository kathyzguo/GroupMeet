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
          name: "Testing 1",
          description: null,
          start_time: "2026-12-05T18:30:00+00:00",
          location: null,
          type: "GROUP"},
        {id: "0239842309432908", 
          name: "Testing 2",
          description: "Testing wrapping descriptions if the Aeon of Elation does her blessing and then the blessed get blessed!",
          start_time: "2026-12-05T18:30:00+00:00",
          end_time: "2026-12-05T20:30:00+00:00",
          location: "Hollister Hall",
          type: "GROUP"},
        {id: "02398423039432908", 
          name: "Testing 3",
          description: "Testing wrapping descriptions if the Aeon of Elation does her blessing and then the blessed get blessed!",
          start_time: "2026-12-05T18:30:00+00:00",
          end_time: "2026-12-05T20:30:00+00:00",
          location: "Hollister Hall",
          type: "GROUP"},
        {id: "02398423019432908", 
          name: "Testing 4",
          description: "Testing wrapping descriptions if the Aeon of Elation does her blessdescriptions if the Aeon of Elation does her bledescriptions if the Aeon of Elation does her bledescriptions if the Aeon of Elation does her bledescriptions if the Aeon of Elation does her bleing and then the blessed get blessed!",
          start_time: "2026-12-05T18:30:00+00:00",
          end_time: "2026-12-05T20:30:00+00:00",
          location: "Hollister Hall",
          type: "GROUP"},
        {id: "02398423049432908", 
          name: "Testing 5",
          description: "Testing wrapping descriptions if the Aeon of Elation does her blessing and then the blessed get blessed!",
          start_time: "2026-12-05T18:30:00+00:00",
          end_time: "2026-12-05T20:30:00+00:00",
          location: "Hollister Hall",
          type: "GROUP"}]
      }/>
    </div>
  );
}