import Link from "next/link";
import { COMMUNITY } from "@/lib/content/publications";

export default function CommunityInvite({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div className="community-invite">
      <p className="eyebrow">Continue at your own pace</p>
      <h2>Bring your questions into the conversation.</h2>
      <p>
        What did you recognize in the story? You can watch the latest episode
        and share your own reflection in its YouTube discussion.
      </p>
      {COMMUNITY.subscribeUrl ? (
        <>
          <a className="in-btn in-btn-primary" href={COMMUNITY.subscribeUrl}>
            Join the free publication <span aria-hidden="true">↗</span>
          </a>
          <p className="supporting-copy">
            Choose whether to subscribe on the publication’s own page.
          </p>
        </>
      ) : (
        <>
          <a
            className="in-btn in-btn-primary"
            href="https://www.youtube.com/watch?v=7VMG5pfd9Rc"
          >
            Join the conversation on YouTube <span aria-hidden="true">↗</span>
          </a>
          <p className="supporting-copy">
            Deeper writing is being prepared. Email signup is not open yet.
          </p>
        </>
      )}
      {compact && (
        <Link prefetch={false} className="text-link" href="/community">
          A place for reflection and connection{" "}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}
