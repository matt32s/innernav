export interface PodcastEpisode {
  title: string;
  description: string;
  youtubeId: string;
  durationMinutes: number;
}

// Add verified public podcast episodes here. Transmissions remain a separate archive.
export const podcastEpisodes: PodcastEpisode[] = [];

// Set only after verifying the existing publisher and its free subscribe page.
export const COMMUNITY: {
  subscribeUrl: string | null;
  publicationUrl: string | null;
} = {
  subscribeUrl: null,
  publicationUrl: null,
};
