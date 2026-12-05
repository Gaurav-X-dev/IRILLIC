"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import type { Leader } from "@/types/site.types";

function LinkedInPill({ href, name }: { href: string; name: string }) {
  return (
    <a
      className="leader__connect"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Connect with ${name} on LinkedIn (opens in a new tab)`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#0a66c2" />
        <path
          fill="#fff"
          d="M7.1 9.4H4.6V19h2.5zM5.9 5a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zM19.4 13.6c0-2.6-1.4-4.4-3.8-4.4-1.2 0-2.1.6-2.5 1.3V9.4h-2.4V19h2.5v-5c0-1.3.6-2.1 1.7-2.1s1.6.8 1.6 2.1v5h2.5z"
        />
      </svg>
      <span>Connect</span>
    </a>
  );
}

function LeaderCard({
  leader,
  bioId,
  finePointer,
}: {
  leader: Leader;
  bioId: string;
  finePointer: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const name = leader.name?.trim() || leader.role;
  const role = leader.name?.trim() ? leader.role : "";
  const description = leader.description?.trim() || leader.focusLine;
  const paragraphs = (leader.bio?.trim() || description || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const hasBio = paragraphs.length > 0 || (leader.focus?.length ?? 0) > 0;

  return (
    <article
      className={`leader reveal${isOpen ? " is-open" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) setIsOpen(false);
      }}
      onMouseLeave={() => {
        if (finePointer && isOpen) setIsOpen(false);
      }}
    >
      <div className="leader__photo">
        <span className="leader__dot" aria-hidden="true" />
        <div className="leader__media">
          {leader.image ? (
            <Image
              src={leader.image}
              alt={leader.alt || name}
              width={360}
              height={360}
              unoptimized
            />
          ) : (
            <span className="leader__placeholder" aria-hidden="true">
              {leader.mono || name.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>
        {hasBio ? (
          <button
            type="button"
            className="leader__more"
            aria-expanded={isOpen}
            aria-controls={bioId}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <Plus aria-hidden="true" />
            <span className="sr-only">Read {name}&rsquo;s bio</span>
          </button>
        ) : null}
      </div>

      <div className="leader__body">
        <h3 className="leader__role">{name}</h3>
        {role ? <p className="leader__designation">{role}</p> : null}
        {description ? <p className="leader__fn">{description}</p> : null}
        {leader.linkedInUrl ? (
          <LinkedInPill href={leader.linkedInUrl} name={name} />
        ) : null}
      </div>

      {hasBio ? (
        <div
          className="leader__bio"
          id={bioId}
          role="region"
          aria-label={`About ${name}`}
        >
          <button
            type="button"
            className="leader__close"
            aria-label="Close bio"
            onClick={() => setIsOpen(false)}
          >
            <X aria-hidden="true" />
          </button>
          <div className="leader__bio-text" tabIndex={0}>
            {paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            {leader.focus?.length ? (
              <ul className="leader__focus-list" aria-label="Focus areas">
                {leader.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
          {leader.linkedInUrl ? (
            <LinkedInPill href={leader.linkedInUrl} name={name} />
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

/** Leadership grid preserving CMS data while matching the portrait + slide-up bio design. */
export function LeadersGrid({ leaders }: { leaders: Leader[] }) {
  const [finePointer, setFinePointer] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  const management = leaders.filter((leader) => leader.group === "Leadership");
  const board = leaders.filter((leader) => leader.group !== "Leadership");
  const hasAnyBio = leaders.some(
    (leader) =>
      Boolean(
        leader.bio?.trim() ||
        leader.description?.trim() ||
        leader.focusLine?.trim(),
      ) || (leader.focus?.length ?? 0) > 0,
  );
  const bioHint = finePointer
    ? "Hover over a card to read the bio."
    : "Tap + on a card to read the bio.";

  return (
    <>
      {management.length > 0 && (
        <>
          <div className="leaders-group-head reveal">
            <p className="group-title">Leadership team</p>
            {hasAnyBio ? <span>{bioHint}</span> : null}
          </div>
          <div className="leaders">
            {management.map((leader, index) => (
              <LeaderCard
                key={`${leader.name ?? ""}-${leader.role}-${index}`}
                leader={leader}
                bioId={`leader-bio-m-${index}`}
                finePointer={finePointer}
              />
            ))}
          </div>
        </>
      )}
      {board.length > 0 && (
        <>
          <div className="leaders-group-head reveal">
            <p className="group-title">Scientific Advisory Board</p>
          </div>
          <div className="leaders leaders--3">
            {board.map((leader, index) => (
              <LeaderCard
                key={`${leader.name ?? ""}-${leader.role}-${index}`}
                leader={leader}
                bioId={`leader-bio-b-${index}`}
                finePointer={finePointer}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}
