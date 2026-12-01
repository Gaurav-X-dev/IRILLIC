import Image from "next/image";
import { Linkedin } from "lucide-react";
import type { Leader } from "@/types/site.types";

function LeaderCard({ leader }: { leader: Leader }) {
  const name = leader.name?.trim() || leader.role;
  const role = leader.name?.trim() ? leader.role : "";
  const description = leader.description?.trim() || leader.focusLine;

  return (
    <article className="leader reveal">
      <div className="leader__media">
        {leader.image ? (
          <Image
            src={leader.image}
            alt={leader.alt || name}
            width={520}
            height={440}
            unoptimized
          />
        ) : (
          <span className="leader__placeholder" aria-hidden="true">
            {leader.mono || name.slice(0, 2).toUpperCase()}
          </span>
        )}
        {leader.linkedInUrl && (
          <a
            className="leader__linkedin"
            href={leader.linkedInUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${name}'s LinkedIn profile`}
          >
            <Linkedin aria-hidden="true" />
          </a>
        )}
      </div>
      <div className="leader__body">
        <h3 className="leader__role">{name}</h3>
        {role && <p className="leader__designation">{role}</p>}
        {description && <p className="leader__fn">{description}</p>}
      </div>
    </article>
  );
}

/** Compact leadership grid driven by the simplified CMS fields. */
export function LeadersGrid({ leaders }: { leaders: Leader[] }) {
  const management = leaders.filter((leader) => leader.group === "Leadership");
  const board = leaders.filter((leader) => leader.group !== "Leadership");

  return (
    <>
      {management.length > 0 && (
        <>
          <p className="group-title reveal">Leadership team</p>
          <div className="leaders">
            {management.map((leader) => (
              <LeaderCard
                key={`${leader.name ?? ""}-${leader.role}`}
                leader={leader}
              />
            ))}
          </div>
        </>
      )}
      {board.length > 0 && (
        <>
          <p className="group-title reveal">Scientific Advisory Board</p>
          <div className="leaders leaders--3">
            {board.map((leader) => (
              <LeaderCard
                key={`${leader.name ?? ""}-${leader.role}`}
                leader={leader}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}
