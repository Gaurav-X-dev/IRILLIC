"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Linkedin, Pause, Play } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  organisation: string;
  image: string;
  imageAlt: string;
  linkedInUrl: string;
  isActive: boolean;
};

export function TestimonialCarousel({
  items,
  autoPlay,
  intervalSeconds,
}: {
  items: TestimonialItem[];
  autoPlay: boolean;
  intervalSeconds: number;
}) {
  const activeItems = useMemo(
    () => items.filter((item) => item.isActive),
    [items],
  );
  const viewportRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(3);
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const lastIndex = Math.max(0, activeItems.length - visible);
  const canMove = lastIndex > 0;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const update = () => {
      const width = viewport.clientWidth;
      const count = activeItems.length;
      if (width >= 1100) setVisible(Math.min(Math.max(count, 1), 4));
      else if (width >= 640) setVisible(Math.min(Math.max(count, 1), 2));
      else setVisible(1);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [activeItems.length]);

  useEffect(
    () => setIndex((current) => Math.min(current, lastIndex)),
    [lastIndex],
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const gap = 18;
    const cardWidth = (viewport.clientWidth - gap * (visible - 1)) / visible;
    viewport.scrollTo({
      left: index * (cardWidth + gap),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [index, reducedMotion, visible]);

  useEffect(() => {
    if (
      !autoPlay ||
      userPaused ||
      interactionPaused ||
      reducedMotion ||
      !canMove
    )
      return;
    const delay = Math.max(3, Math.min(15, intervalSeconds)) * 1000;
    const timer = window.setInterval(
      () => setIndex((current) => (current >= lastIndex ? 0 : current + 1)),
      delay,
    );
    return () => window.clearInterval(timer);
  }, [
    autoPlay,
    canMove,
    interactionPaused,
    intervalSeconds,
    lastIndex,
    reducedMotion,
    userPaused,
  ]);

  if (!activeItems.length) return null;

  return (
    <div
      className="testimonial-carousel reveal"
      role="region"
      aria-roledescription="carousel"
      aria-label="Clinician testimonials"
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocus={() => setInteractionPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setInteractionPaused(false);
      }}
    >
      <div className="testimonial-carousel__viewport" ref={viewportRef}>
        <div
          className="testimonial-carousel__track"
          style={
            {
              "--testimonial-width": `calc(${100 / visible}% - ${(18 * (visible - 1)) / visible}px)`,
            } as React.CSSProperties
          }
        >
          {activeItems.map((testimonial, itemIndex) => {
            const initials = testimonial.name
              .split(/\s+/)
              .filter(Boolean)
              .slice(0, 2)
              .map((part) => part[0])
              .join("")
              .toUpperCase();
            return (
              <figure
                className="testimonial"
                key={`${testimonial.name}-${itemIndex}`}
                aria-label={`${itemIndex + 1} of ${activeItems.length}`}
              >
                <div className="testimonial__media">
                  {testimonial.image ? (
                    <Image
                      className="testimonial__portrait"
                      src={testimonial.image}
                      alt={testimonial.imageAlt || testimonial.name}
                      width={208}
                      height={208}
                      unoptimized
                    />
                  ) : (
                    <span className="testimonial__initials" aria-hidden="true">
                      {initials}
                    </span>
                  )}
                  {testimonial.linkedInUrl ? (
                    <a
                      className="testimonial__linkedin"
                      href={testimonial.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${testimonial.name}'s LinkedIn profile`}
                    >
                      <Linkedin aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
                <figcaption>
                  <span className="testimonial__person">
                    <strong>{testimonial.name}</strong>
                    {testimonial.role ? <span>{testimonial.role}</span> : null}
                    {testimonial.organisation ? (
                      <small>{testimonial.organisation}</small>
                    ) : null}
                  </span>
                </figcaption>
                <div className="testimonial__body">
                  <blockquote>
                    <p>{testimonial.quote}</p>
                  </blockquote>
                </div>
              </figure>
            );
          })}
        </div>
      </div>

      {canMove ? (
        <div className="testimonial-carousel__controls">
          <div className="testimonial-carousel__arrows">
            <button
              type="button"
              onClick={() =>
                setIndex((current) => (current <= 0 ? lastIndex : current - 1))
              }
              aria-label="Previous testimonials"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() =>
                setIndex((current) => (current >= lastIndex ? 0 : current + 1))
              }
              aria-label="Next testimonials"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
          <div
            className="testimonial-carousel__dots"
            aria-label="Choose testimonial group"
          >
            {Array.from({ length: lastIndex + 1 }, (_, dotIndex) => (
              <button
                type="button"
                key={dotIndex}
                className={dotIndex === index ? "is-active" : ""}
                onClick={() => setIndex(dotIndex)}
                aria-label={`Show testimonial group ${dotIndex + 1}`}
                aria-current={dotIndex === index ? "true" : undefined}
              />
            ))}
          </div>
          {autoPlay && !reducedMotion ? (
            <button
              type="button"
              className="testimonial-carousel__pause"
              onClick={() => setUserPaused((current) => !current)}
              aria-label={
                userPaused
                  ? "Resume automatic sliding"
                  : "Pause automatic sliding"
              }
            >
              {userPaused ? (
                <Play aria-hidden="true" />
              ) : (
                <Pause aria-hidden="true" />
              )}
              <span>{userPaused ? "Play" : "Pause"}</span>
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
