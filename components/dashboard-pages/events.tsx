import EventTile from "./event-tile";
import type {UpcomingEventsProps} from "./page-types"


export default function Events({ events }: UpcomingEventsProps) {
  return (
    <section className="w-full bg-white p-6 pt-[60px]">
      <h2 className="text-2xl font-semibold text-gray-900">
        Your upcoming events:
      </h2>
      <hr className="mb-8 mt-3 border-t-2 border-gray-200" />

      {events.length === 0 ? (
        <p className="text-gray-500">
          You haven&rsquo;t accepted any upcoming events yet.
        </p>
      ) : (
        <div className="flex flex-wrap gap-8">
          {events.map((event) => (
            <EventTile key={event.id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
}