import copy from "@/lib/copy.json";
import { RoomPage } from "@/components/RoomPage";
import { SovereignForm } from "@/components/BookingForms";
const c = copy as Record<string, string[]>;
export default function Page() {
  return (
    <>
      <RoomPage title={c.sovereign[0]} lines={c.sovereign.slice(1)} />
      <SovereignForm />
      <section className="section centered">
        <span className="eyebrow">Your Seat Awaits</span>
        <h2 className="serif">The Sovereign Seat Attunement™</h2>
        <p>A single, profound encounter.</p>
        <p>75–90 minutes</p>
        <p>Investment: $444</p>
        <p>If this remains your yes, you are welcome to continue.</p>
        <p>
          <span className="text-link">Complete My Booking →</span>
        </p>
      </section>
    </>
  );
}
