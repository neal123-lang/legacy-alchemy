import copy from "@/lib/copy.json";
import { RoomPage } from "@/components/RoomPage";
const c = copy as Record<string, string[]>;
export default function Page() {
  return (
    <RoomPage
      title={c["season"][0]}
      lines={c["season"].slice(1)}
      image={""}
      links={[]}
    />
  );
}
