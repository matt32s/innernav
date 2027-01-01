"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import NavigationSphere from "@/components/motion/NavigationSphere";

const destinations = [
  {
    id: "transmissions",
    label: "Transmissions",
    detail: "10 episodes",
    href: "/transmission",
    symbol: "01",
  },
  {
    id: "podcast",
    label: "Podcast",
    detail: "In preparation",
    href: "/podcast",
    symbol: "02",
  },
  {
    id: "deeper",
    label: "Deeper",
    detail: "Conversation",
    href: "/community",
    symbol: "03",
  },
] as const;
type Destination = (typeof destinations)[number]["id"];
const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function ExplorationDeck({
  transmissions,
  podcast,
  deeper,
}: {
  transmissions: ReactNode;
  podcast: ReactNode;
  deeper: ReactNode;
}) {
  const [active, setActive] = useState<Destination>("transmissions");
  const enhanced = useSyncExternalStore(
    subscribeToHydration,
    clientSnapshot,
    serverSnapshot,
  );
  const panels = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const readHash = () => {
      const key = window.location.hash.slice(1);
      if (destinations.some((item) => item.id === key))
        setActive(key as Destination);
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  function select(id: Destination, reveal = true) {
    setActive(id);
    const url = new URL(window.location.href);
    url.hash = id;
    window.history.replaceState(null, "", url);
    if (reveal)
      requestAnimationFrame(() => {
        const panel = panels.current?.querySelector<HTMLElement>(
          `#panel-${id}`,
        );
        panel?.focus({ preventScroll: true });
        if (window.matchMedia("(max-width: 760px)").matches)
          panel?.scrollIntoView({ block: "start" });
      });
  }

  return (
    <div className="in-shell exploration-deck">
      <aside className="deck-rail" aria-label="Explore Inner Navigation">
        <div className="deck-identity">
          <div className="deck-brand-copy">
            <p className="eyebrow">Inner Navigation / Mateo</p>
            <h1>
              The direction
              <br />
              is inward.
            </h1>
            <p className="deck-caption">A personal exploration.</p>
          </div>
          <NavigationSphere />
        </div>
        <div
          id="deck-navigation"
          className="deck-tabs"
          role={enhanced ? "tablist" : "navigation"}
          aria-label="Sections"
          aria-orientation={enhanced ? "vertical" : undefined}
        >
          {destinations.map((item, index) => (
            <a
              key={item.id}
              id={`tab-${item.id}`}
              role={enhanced ? "tab" : undefined}
              aria-selected={enhanced ? active === item.id : undefined}
              data-selected={active === item.id}
              aria-controls={enhanced ? `panel-${item.id}` : undefined}
              tabIndex={enhanced && active !== item.id ? -1 : 0}
              href={item.href}
              onClick={(event) => {
                if (
                  event.button ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                select(item.id);
              }}
              onKeyDown={(event) => {
                if (event.key === " ") {
                  event.preventDefault();
                  select(item.id);
                  return;
                }
                let next = index;
                if (["ArrowDown", "ArrowRight"].includes(event.key))
                  next = (index + 1) % destinations.length;
                else if (["ArrowUp", "ArrowLeft"].includes(event.key))
                  next =
                    (index + destinations.length - 1) % destinations.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = destinations.length - 1;
                else return;
                event.preventDefault();
                select(destinations[next].id, false);
                document
                  .getElementById(`tab-${destinations[next].id}`)
                  ?.focus();
              }}
            >
              <span className="deck-tab-symbol" aria-hidden="true">
                {item.symbol}
              </span>
              <span>
                <span className="deck-tab-label">{item.label}</span>
                <span className="deck-tab-detail">{item.detail}</span>
              </span>
              <span className="deck-tab-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
        <p className="deck-rail-note">
          Shadow work.
          <br />
          Consciousness.
          <br />
          The human experience.
        </p>
      </aside>
      <div ref={panels} className="deck-workspace">
        {destinations.map((item) => (
          <section
            key={item.id}
            id={`panel-${item.id}`}
            className="deck-panel"
            role={enhanced ? "tabpanel" : undefined}
            aria-labelledby={`tab-${item.id}`}
            tabIndex={-1}
            hidden={active !== item.id}
          >
            <a
              href="#deck-navigation"
              className="text-link deck-return"
              onClick={(event) => {
                if (
                  event.button ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                document
                  .getElementById(`tab-${active}`)
                  ?.focus({ preventScroll: true });
                document
                  .getElementById("deck-navigation")
                  ?.scrollIntoView({ block: "start" });
              }}
            >
              ↑ Sections
            </a>
            {item.id === "transmissions"
              ? transmissions
              : item.id === "podcast"
                ? podcast
                : deeper}
          </section>
        ))}
      </div>
    </div>
  );
}
