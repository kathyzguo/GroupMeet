"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Plus } from "lucide-react";
import { cn } from "@/lib/utils"; // swap for your own class-joining helper if you don't have one
import type {GroupSidebarProps} from "./nav_types"

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

/** Shared tile: circle at rest, rounded square on hover/active, with a left pill. */
function Tile({
  href,
  label,
  active,
  children,
  accent = "hover:bg-indigo-500",
  activeAccent = "bg-indigo-500",
}: {
  href: string;
  label: string;
  active: boolean;
  children: React.ReactNode;
  accent?: string;
  activeAccent?: string;
}) {
  return (
    <div className="group relative flex w-full items-center justify-center">
      {/* Left pill indicator */}
      <span
        aria-hidden
        className={cn(
          "absolute left-0 w-1 rounded-r-full bg-white transition-all duration-200",
          active ? "h-10" : "h-2 opacity-0 group-hover:opacity-100 group-hover:h-5"
        )}
      />

      <Link
        href={href}
        aria-label={label}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex h-12 w-12 items-center justify-center overflow-hidden text-sm font-semibold text-zinc-100 transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
          active
            ? cn("rounded-2xl", activeAccent)
            : cn("rounded-[24px] bg-zinc-700 hover:rounded-2xl", accent)
        )}
      >
        {children}
      </Link>

      {/* Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none absolute left-[calc(100%+4px)] z-50 hidden whitespace-nowrap rounded-md bg-zinc-950 px-3 py-1.5 text-sm font-medium text-zinc-100 shadow-lg group-hover:block group-focus-within:block"
      >
        {label}
      </span>
    </div>
  );
}

export default function GroupSidebar({
  groups,
  createHref = "/dashboard/groups/new",
}: GroupSidebarProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Groups"
      className="flex h-full w-[72px] shrink-0 flex-col items-center gap-2 bg-zinc-900 py-3"
    >
      {/* Home / dashboard */}
      <Tile
        href="/dashboard"
        label="Home"
        active={pathname === "/dashboard"}
      >
        <Home className="h-5 w-5" />
      </Tile>

      <div className="h-px w-8 rounded bg-zinc-700" />

      {/* Groups (scrolls if the list gets long, scrollbar hidden) */}
      <div className="flex w-full flex-1 flex-col items-center gap-2 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {groups.map((group) => {
          const href = `/dashboard/groups/${group.id}`;
          const active = pathname.startsWith(href);

          return (
            <Tile key={group.id} href={href} label={group.name} active={active}>
              {group.icon_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={group.icon_url}
                  alt=""
                  className="h-full w-full object-cover"
                />
              ) : (
                initials(group.name)
              )}
            </Tile>
          );
        })}
      </div>

      {/* Create group */}
      <Tile
        href={createHref}
        label="Create a group"
        active={pathname === createHref}
        accent="text-emerald-400 hover:bg-emerald-500 hover:text-white"
        activeAccent="bg-emerald-500"
      >
        <Plus className="h-5 w-5" />
      </Tile>
    </nav>
  );
}