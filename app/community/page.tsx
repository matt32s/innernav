import type { Metadata } from "next";
import { DeeperCollection } from "@/components/Collections";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Deeper",
  description:
    "Explore the conversations, deeper writing and free publication from Inner Navigation. See the available destinations and publication status.",
  path: "/community",
});
export default function Community() {
  return (
    <section className="in-shell collection-page">
      <DeeperCollection heading="h1" />
    </section>
  );
}
