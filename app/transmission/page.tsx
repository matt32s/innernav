import type { Metadata } from "next";
import { TransmissionCollection } from "@/components/Collections";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Transmission",
  description:
    "The complete ten-part Transmission Series. Shadow work, consciousness and a personal transformation documented from inside the process.",
  path: "/transmission",
});
export default function TransmissionIndex() {
  return (
    <section className="in-shell collection-page">
      <TransmissionCollection heading="h1" />
    </section>
  );
}
