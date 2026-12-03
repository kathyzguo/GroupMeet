import type {EventItem} from "./page-types"

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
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
        relative flex w-full max-w-[350px]
        flex-col rounded-3xl bg-white p-6 text-gray-900
        shadow-[-2px_-2px_10px_6px_rgba(0,225,255,0.25),4px_4px_12px_8px_rgba(132,0,255,0.25)]
        transition-transform duration-300 ease-out
        hover:z-10 hover:scale-105
      "
    >
      <h3 className="text-xl font-semibold">{event.name}</h3>

      <hr className="my-4 border-t border-gray-200" />

      <p className="text-sm leading-relaxed text-gray-600">
        {event.description || "No description provided."}
      </p>

      <div className="mt-auto space-y-1 text-sm font-medium">
        <hr className="my-4 border-t border-gray-200" />
        {event.start_time == null ? (<p>Time: TBD</p>) : (
          <p>{formatTime(event.start_time)}
            {event.end_time != null && ` to ${formatTime(event.end_time)}`}
          </p>
        )}
        <p className="text-gray-600">
          {event.location || "Location: TBD"}
        </p>
      </div>
    </article>
  );
}