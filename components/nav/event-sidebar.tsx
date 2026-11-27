"use client";

import { useState } from "react";
import { CalendarDays, CalendarPlus, Ticket, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Tab } from "./nav-types"

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "events", label: "Events", icon: Ticket },
  { id: "friends", label: "Friends", icon: Users },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
];

export default function EventSidebar() {
  const [active, setActive] = useState<Tab>("events");

  function handleSelect(tab: Tab) {
    setActive(tab);
    // TODO: add the action for each tab here
  }

  function handleCreateEvent() {
    // TODO: open create-event flow
  }

  return (
    <aside
        aria-label="Event navigation"
        className="relative z-10 flex h-full w-60 shrink-0 flex-col bg-[#333338] px-2 pb-3 pt-[60px]"
    >
      {/* Tabs */}
      <nav className="flex flex-col gap-1.5">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex w-full items-center gap-3 rounded-md px-4 py-2 text-left font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                isActive
                  ? "bg-zinc-700 text-white"
                  : "text-zinc-400 hover:bg-zinc-700/50 hover:text-zinc-100"
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="my-3 h-px bg-zinc-700" />

      {/* Invitations */}
      <section className="flex min-h-0 flex-1 flex-col">
        <h2 className="px-3 text-xs font-semibold uppercase tracking-wide text-zinc-400">
          Invitations
        </h2>
        {/* Content to be specified later */}
        <div className="mt-2 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" />
      </section>

      {/* Create Event */}
      <button
        type="button"
        onClick={handleCreateEvent}
        className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-[22px] bg-zinc-700 font-semibold text-white transition-all duration-200 hover:rounded-xl hover:bg-gradient-to-b hover:bg-[#8724FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <CalendarPlus className="h-5 w-5" />
        Create Event
      </button>
    </aside>
  );
}