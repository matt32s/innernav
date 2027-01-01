import Link from "next/link";
import { COMMUNITY } from "@/lib/content/publications";

export default function CommunityInvite({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div
      className={`community-invite${compact ? " community-invite-compact" : ""}`}
    >
      <p className="in-label text-lift">THE INNER CIRCLE / SUBSTACK</p>
      <h2 className="section-title">
        There is more
        <br />
        beneath the surface.
      </h2>
      <p className="section-copy">
        Longer notes on shadow work, consciousness and the questions that stay
        with us. A quieter place to explore the work together.
      </p>
      {COMMUNITY.subscribeUrl ? (
        <>
          <a className="in-btn in-btn-primary" href={COMMUNITY.subscribeUrl}>
            JOIN THE FREE PUBLICATION <span aria-hidden="true">↗</span>
          </a>
          <p className="invite-note">
            Free on Substack. Choose whether to subscribe on the next page.
          </p>
        </>
      ) : (
        <>
          <Link className="in-btn" href={compact ? "/community" : "/podcast"}>
            {compact
              ? "EXPLORE THE NEXT LAYER"
              : "FOLLOW THE CONTINUING CONVERSATION"}
            <span aria-hidden="true"> ↗</span>
          </Link>
          <p className="invite-note">
            The free publication is being prepared. Email signup is not open
            yet.
          </p>
        </>
      )}
    </div>
  );
}
