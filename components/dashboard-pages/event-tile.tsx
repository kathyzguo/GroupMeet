import type {EventItem} from "./page-types"

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function EventTile({ event }: { event: EventItem }) {
  return (
    <article
      className="
        group flex w-full min-w-[300px] max-w-[500px] flex-1 basis-[300px]
        flex-col rounded-3xl bg-white p-6 text-gray-900
        shadow-[0_0_24px_4px_rgba(20,208,255,0.35),0_12px_36px_6px_rgba(131,0,254,0.25)]
        transition-colors duration-300
        hover:bg-gradient-to-b hover:from-[#14D0FF] hover:to-[#8300FE]
        hover:text-white
      "
    >
      <h3 className="text-xl font-semibold">{event.name}</h3>

      <hr className="my-4 border-t border-gray-200 group-hover:border-white/40" />

      <p className="text-sm leading-relaxed text-gray-600 group-hover:text-white/90">
        {event.description || "No description provided"}
      </p>

      <hr className="my-4 border-t border-gray-200 group-hover:border-white/40" />

      <div className="mt-auto space-y-1 text-sm font-medium">
        <p>{formatTime(event.start_time)}</p>
        <p className="text-gray-600 group-hover:text-white/90">
          {event.location || "No Location"}
        </p>
      </div>
    </article>
  );
}