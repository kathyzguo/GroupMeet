"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, UserPlus, Plus } from "lucide-react";
import { cn } from "@/lib/utils"; // swap for your own class-joining helper if you don't have one
import type { GroupSidebarProps } from "./nav-types";

function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]!.toUpperCase())
      .join("") || "?"
  );
}

const DEFAULT_ACCENT =
  "hover:bg-gradient-to-b hover:from-[#14D0FF] hover:to-[#8300FE]";
const DEFAULT_ACTIVE_ACCENT = "bg-gradient-to-b from-[#14D0FF] to-[#8300FE]";

/** Shared tile: circle at rest, rounded square on hover/active, with a left pill. */
function Tile({
  href,
  label,
  active,
  children,
  accent = DEFAULT_ACCENT,
  activeAccent = DEFAULT_ACTIVE_ACCENT,
}: {
  href: string;
  label: string;
  active: boolean;
  children: ReactNode;
  accent?: string;
  activeAccent?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tooltipPos, setTooltipPos] = useState<{
    top: number;
    left: number;
  } | null>(null);

  // The tooltip is position: fixed, so it is not clipped by the scrolling
  // group list. We place it using the tile's position in the viewport.
  const showTooltip = () => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setTooltipPos({ top: rect.top + rect.height / 2, left: rect.right + 4 });
  };
  const hideTooltip = () => setTooltipPos(null);

  return (
    <div
      ref={ref}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
      className="group relative flex w-full items-center justify-center"
    >
      {/* Left pill indicator */}
      <span
        aria-hidden
        className={cn(
          "absolute left-0 top-1/2 w-1 -translate-y-1/2 rounded-r-full bg-white transition-all duration-200",
          active
            ? "h-10"
            : "h-2 opacity-0 group-hover:h-5 group-hover:opacity-100"
        )}
      />

      <Link
        href={href}
        aria-label={label}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex h-12 w-12 items-center justify-center overflow-hidden text-lg font-semibold text-zinc-100 transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
          active
            ? cn("rounded-2xl", activeAccent)
            : cn("rounded-[24px] bg-zinc-700 hover:rounded-2xl", accent)
        )}
      >
        {children}
      </Link>

      {/* Tooltip */}
      {tooltipPos && (
        <span
          role="tooltip"
          style={{ top: tooltipPos.top, left: tooltipPos.left }}
          className="pointer-events-none fixed z-50 -translate-y-1/2 whitespace-nowrap rounded-md bg-zinc-950 px-3 py-1.5 text-sm font-medium text-zinc-100 shadow-lg"
        >
          {label}
        </span>
      )}
    </div>
  );
}

export default function GroupSidebar({
  groups,
  createHref = "/dashboard/groups/new",
  joinHref = "/dashboard/groups/join",
}: GroupSidebarProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Groups"
      className="relative z-30 flex h-full w-[72px] shrink-0 flex-col items-center gap-2 bg-zinc-900 py-3"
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
          const hasImage = Boolean(group.icon_url);

          return (
            <Tile
              key={group.id}
              href={href}
              label={group.name}
              active={active}
              // Image groups: no gradient behind the picture.
              // Groups without an image keep the default gradient.
              {...(hasImage
                ? { accent: "", activeAccent: "bg-zinc-700" }
                : {accent: "text-white hover:bg-[#503EF7] hover:text-white", activeAccent: "bg-[#503EF7]"})}
            >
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

      {/* Join group */}
      <Tile
        href={joinHref}
        label="Join a group"
        active={pathname === joinHref}
        accent="text-white hover:bg-[#8724FF] hover:text-white"
        activeAccent="bg-[#8724FF]"
      >
        <UserPlus className="h-5 w-5" />
      </Tile>

      {/* Create group */}
      <Tile
        href={createHref}
        label="Create a group"
        active={pathname === createHref}
        accent="text-white hover:bg-[#8724FF] hover:text-white"
        activeAccent="bg-[#8724FF]"
      >
        <Plus className="h-5 w-5" />
      </Tile>
    </nav>
  );
}