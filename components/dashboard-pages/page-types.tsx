/* For event page */
export type EventItem = {
  id: string;
  name: string;
  description: string | null;
  start_time: string;
  end_time?: string;
  location: string | null;
  type: Type
  group_id?: string
};

export type Type = "GROUP" | "DIRECT"

export type UpcomingEventsProps = {
  events: EventItem[];
};