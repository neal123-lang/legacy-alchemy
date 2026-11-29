import copy from "@/lib/copy.json";
import { RoomPage } from "@/components/RoomPage";
const c = copy as Record<string, string[]>;
export default function Page() {
  return (
    <RoomPage
      title={c.choice[0]}
      lines={c.choice.slice(1)}
      links={[
        { label: "Begin the Pilgrimage", href: "/begin-here" },
        { label: "Enter the Sovereign Seat", href: "/sovereign-seat" },
        { label: "Enter the Gathering", href: "/gatherings" },
      ]}
    />
  );
}
