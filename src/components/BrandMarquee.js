import styles from "./BrandMarquee.module.css";
import { brandMarqueeItems } from "@/data/brandMarqueeData";

function BrandItem({ brand, isDuplicate = false }) {
  return (
    <div className={styles.item}>
      {brand.logo ? (
        <img
          className={styles.logoImage}
          src={brand.logo}
          alt={isDuplicate ? "" : brand.name}
          draggable="false"
        />
      ) : (
        <>
          <span className={styles.logoMark} aria-hidden="true">
            L
          </span>

          <span className={styles.wordmark}>
            {brand.name}
          </span>
        </>
      )}
    </div>
  );
}

export default function BrandMarquee() {
  return (
    <div
      className={styles.marquee}
      role="region"
      aria-label="LayerBites and partner brands"
    >
      <div className={styles.track}>
        {[false, true].map((isDuplicate) => (
          <div
            className={styles.group}
            key={isDuplicate ? "duplicate" : "original"}
            aria-hidden={isDuplicate ? "true" : undefined}
          >
            {brandMarqueeItems.map((brand) => (
              <BrandItem
                key={brand.id}
                brand={brand}
                isDuplicate={isDuplicate}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}