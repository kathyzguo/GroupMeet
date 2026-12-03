/* For event page */
export type EventItem = {
  id: string;
  name: string;
  description: string | null;
  start_time: string | null;
  end_time: string | null;
  location: string | null;
  tags: string[];
  type: Type;
  group_id: string | null;
  created_by: string
};

export type Type = "GROUP" | "DIRECT"

export type UpcomingEventsProps = {
  events: EventItem[];
};