import ExplorationDeck from "@/components/ExplorationDeck";
import {
  TransmissionCollection,
  PodcastCollection,
  DeeperCollection,
} from "@/components/Collections";

export default function Home() {
  return (
    <ExplorationDeck
      transmissions={<TransmissionCollection />}
      podcast={<PodcastCollection />}
      deeper={<DeeperCollection />}
    />
  );
}
