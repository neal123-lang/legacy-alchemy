
import copy from "@/lib/copy.json";
import { RoomPage } from "@/components/RoomPage";

const c = copy as Record<string, string[]>;

export default function Page() {
  return (
    <RoomPage
      title="The House Opens"
      eyebrow="A JOURNEY OF DISCOVERY"
      lines={c.house.slice(1)}
      image="/images/house-opens.png"
      alt="The broad winding path of the Pilgrimage"
      imageCaption="EVERY JOURNEY BEGINS WITH A SINGLE STEP"
      links={[
        { label: "Legacy Alchemy™", href: "/legacy" },
        { label: "Life from Home", href: "/life-from-home" },
        { label: "Is This Your Season?", href: "/season" },
        { label: "Come... Walk With Me", href: "/come-walk-with-me" },
      ]}
    />
  );
}
