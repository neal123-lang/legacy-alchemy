
import copy from "@/lib/copy.json";
import { RoomPage } from "@/components/RoomPage";

const c = copy as Record<string, string[]>;

export default function Page() {
  return (
    <RoomPage
      title="The Well"
      eyebrow="A JOURNEY OF DISCOVERY"
      lines={c.well.slice(1)}
      image="/images/well.png"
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
