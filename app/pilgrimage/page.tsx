
import copy from "@/lib/copy.json";
import { RoomPage } from "@/components/RoomPage";
import PilgrimagePathways from "@/components/PilgrimagePathways";

const c = copy as Record<string, string[]>;

export default function Page() {
  return (
    <>
    <RoomPage
      title="The Pilgrimage"
      eyebrow="A JOURNEY OF DISCOVERY"
      lines={c.pilgrimage.slice(1)}
      image="/images/pilgrimage.png"
      alt="The broad winding path of the Pilgrimage"
      imageCaption="EVERY JOURNEY BEGINS WITH A SINGLE STEP"
      links={[
        { label: "Legacy Alchemy™", href: "/legacy" },
        { label: "Life from Home", href: "/life-from-home" },
        { label: "Is This Your Season?", href: "/season" },
        { label: "Come... Walk With Me", href: "/come-walk-with-me" },
      ]}
    />
    <PilgrimagePathways />
    </>
  );
}
