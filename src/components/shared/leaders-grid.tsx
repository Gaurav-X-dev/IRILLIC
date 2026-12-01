"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, X } from "lucide-react";
import type { Leader } from "@/types/site.types";

function LeaderCard({
  leader,
  onOpen,
}: {
  leader: Leader;
  onOpen: (leader: Leader, button: HTMLButtonElement) => void;
}) {
  const name = leader.name?.trim() || leader.role;
  const designation = leader.name?.trim() ? leader.role : leader.focusLine;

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
            {leader.mono}
          </span>
        )}
        <span className="leader__mono" aria-hidden="true">
          {leader.mono}
        </span>
      </div>
      <div className="leader__body">
        <p className="label">{leader.group}</p>
        <h3 className="leader__role">{name}</h3>
        {designation && <p className="leader__fn">{designation}</p>}
        <button
          className="link leader__btn"
          type="button"
          onClick={(e) => onOpen(leader, e.currentTarget)}
        >
          View profile <ArrowRight className="i" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

/** Leadership & advisory board grid with an accessible profile dialog. */
export function LeadersGrid({ leaders }: { leaders: Leader[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastButton = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState<Leader | null>(null);

  const open = (leader: Leader, button: HTMLButtonElement) => {
    lastButton.current = button;
    setActive(leader);
    dialogRef.current?.showModal();
  };

  const management = leaders.filter((l) => l.group === "Leadership");
  const board = leaders.filter((l) => l.group !== "Leadership");

  return (
    <>
      <p className="group-title reveal">Leadership team</p>
      <div className="leaders">
        {management.map((l) => (
          <LeaderCard key={`${l.name ?? ""}-${l.role}`} leader={l} onOpen={open} />
        ))}
      </div>
      <p className="group-title reveal">Scientific Advisory Board</p>
      <div className="leaders leaders--3">
        {board.map((l) => (
          <LeaderCard key={`${l.name ?? ""}-${l.role}`} leader={l} onOpen={open} />
        ))}
      </div>

      <dialog
        className="modal"
        ref={dialogRef}
        aria-labelledby="bio-modal-title"
        onClose={() => lastButton.current?.focus()}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <button
          className="modal__close"
          type="button"
          aria-label="Close profile"
          onClick={() => dialogRef.current?.close()}
        >
          <X className="i" aria-hidden="true" />
        </button>
        {active && (
          <div className="modal__body">
            <div className="leader-modal__head">
              {active.image ? (
                <Image
                  src={active.image}
                  alt={active.alt || active.name || active.role}
                  width={112}
                  height={112}
                  unoptimized
                />
              ) : (
                <span aria-hidden="true">{active.mono}</span>
              )}
              <div>
                <p className="label">{active.group}</p>
                <p className="modal__title" id="bio-modal-title">
                  {active.name?.trim() || active.role}
                </p>
                {active.name?.trim() && (
                  <p className="leader-modal__role">{active.role}</p>
                )}
                {active.focusLine && (
                  <p className="leader-modal__focus">{active.focusLine}</p>
                )}
              </div>
            </div>
            <p>{active.bio}</p>
            <p className="modal__sub">Focus areas</p>
            <ul className="ticks">
              {active.focus.map((f) => (
                <li key={f}>
                  <Check className="i" aria-hidden="true" /> {f}
                </li>
              ))}
            </ul>
          </div>
        )}
      </dialog>
    </>
  );
}
