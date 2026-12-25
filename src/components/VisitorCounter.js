"use client";

import { useEffect, useState } from "react";
import styles from "./VisitorCounter.module.css";

export default function VisitorCounter() {
  const [count, setCount] = useState(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function registerVisit() {
      try {
        const response = await fetch("/api/visitor-count", {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
        });

        if (!response.ok) {
          throw new Error("Visitor count request failed");
        }

        const data = await response.json();
        const nextCount = Number(data.count);

        if (!Number.isFinite(nextCount)) {
          throw new Error("Invalid visitor count response");
        }

        if (isMounted) {
          setCount(nextCount);
          setUnavailable(false);
        }
      } catch {
        if (isMounted) {
          setUnavailable(true);
        }
      }
    }

    registerVisit();

    return () => {
      isMounted = false;
    };
  }, []);

  const displayCount =
    count === null ? (unavailable ? "Unavailable" : "—") : count.toLocaleString("en-IN");

  return (
    <div
      className={styles.counter}
      role="status"
      aria-live="polite"
      aria-label={
        count === null
          ? "Website visitor count loading"
          : `${count.toLocaleString("en-IN")} website visitors`
      }
      title="A browser is counted once per 24-hour period"
    >
      <i className="fas fa-eye" aria-hidden="true"></i>
      <span className={styles.label}>Visitors</span>
      <strong className={styles.value}>{displayCount}</strong>
    </div>
  );
}
