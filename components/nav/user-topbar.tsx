"use client";

import Link from "next/link";
import { Settings } from "lucide-react";
import type { TopBarProps } from "./nav-types.js"

export default function TopBar({ username, profile_img }: TopBarProps) {
  return (
    <header className="fixed left-0 right-0 top-0 z-20 flex h-12 items-center justify-end gap-3 border-b border-zinc-800 bg-zinc-800 px-4">
      <span className="truncate text-sm text-zinc-300">
        Logged in as <span className="font-medium text-zinc-100">{username}</span>
      </span>

      <Link
        href="/settings"
        aria-label="Settings"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <Settings className="h-5 w-5" />
      </Link>
    </header>
  );
}