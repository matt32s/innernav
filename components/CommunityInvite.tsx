import Link from "next/link";

export default function CommunityInvite({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <aside
      className={`collection-crosslinks${compact ? " collection-crosslinks-compact" : ""}`}
      aria-label="More from Inner Navigation"
    >
      <p className="eyebrow">Explore Inner Navigation</p>
      <div>
        <Link prefetch={false} className="text-link" href="/transmission">
          Transmissions ↗
        </Link>
        <Link prefetch={false} className="text-link" href="/podcast">
          Podcast ↗
        </Link>
        <Link prefetch={false} className="text-link" href="/community">
          Deeper conversation ↗
        </Link>
      </div>
    </aside>
  );
}
