import EventTile from "./event-tile";
import type {UpcomingEventsProps} from "./page-types"

export default function Events({ events }: UpcomingEventsProps) {
  return (
    <section className="w-full bg-white p-10 pt-[70px]">
      <h2 className="text-4xl font-manrope font-semibold text-gray-900">
        Your upcoming events:
      </h2>
      <hr className="mb-8 mt-3 border-t-2 border-gray-200 mt-[20px]" />

      {events.length === 0 ? (
        <p className="text-gray-500">
          You haven&rsquo;t accepted any upcoming events yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventTile key={event.id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
}