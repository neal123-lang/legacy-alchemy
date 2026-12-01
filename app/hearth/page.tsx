import copy from "@/lib/copy.json";
import { RoomPage } from "@/components/RoomPage";
const c = copy as Record<string, string[]>;
export default function Page() {
  return (
    <RoomPage
      title={c["keeper"][0]}
      lines={c["keeper"].slice(1)}
      image={"/images/keeper.png"}
      links={[]}
    />
  );
}
