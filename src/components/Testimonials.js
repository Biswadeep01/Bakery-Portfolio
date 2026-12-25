"use client";
import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/data/testimonialsData";
import s from "./Testimonials.module.css";

export default function Testimonials() {
  const track = useRef(null);
  const hold = useRef(false); // true while the visitor is reading or swiping
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const el = track.current;
      const card = el?.firstElementChild;
      if (!card || hold.current) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
      const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap);
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: "smooth" });
    }, 3500);
    return () => clearInterval(timer);
  }, [paused]);

  const setHold = (value) => () => { hold.current = value; };

  return (
    <section className="section-padding vibrant-section">
      <div className="container">
        <div className={`${s.head} reveal`}>
          <h2 className="display-5 fw-bold mb-2 reveal">Sweet Words</h2>
          <p>What our happy customers say about us.</p>
        </div>

        <div className="reveal">
          <div
            className={s.track}
            ref={track}
            onMouseEnter={setHold(true)}
            onMouseLeave={setHold(false)}
            onTouchStart={setHold(true)}
            onTouchEnd={setHold(false)}
            onTouchCancel={setHold(false)}
          >
            {testimonials.map((item) => (
              <figure key={item.id} className={s.card}>
                <div className={s.stars} role="img" aria-label={`${item.rating} out of 5 stars`}>
                  {"★".repeat(item.rating)}<span>{"★".repeat(5 - item.rating)}</span>
                </div>
                <blockquote>{item.text}</blockquote>
                <figcaption>
                  <img
                    src={item.image || "/assets/placeholder.png"}
                    alt=""
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/assets/placeholder.png"; }}
                  />
                  <div>
                    <strong>{item.name}</strong>
                    <small>{item.location}</small>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          <button type="button" className={s.pause} onClick={() => setPaused(!paused)}>
            {paused ? "▶ Play" : "❚❚ Pause"}
          </button>
        </div>
      </div>
    </section>
  );
}
