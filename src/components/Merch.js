import { merchandise } from "@/data/homeData";
import s from "./Merch.module.css";

const fallback = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = "/assets/placeholder.png";
};

export default function Merch({ onViewDetails, onOrder }) {
  return (
    <section id="merch" className="section-padding">
      <div className="container">
        <div className={`${s.head} reveal`}>
          <h2 className="display-5 fw-bold mb-2 reveal">Gift Hampers &amp; Merch</h2>
          <p>Little boxes of happiness, ready to gift.</p>
        </div>

        <div className={s.grid}>
          {merchandise.map((item) => (
            <article key={item.id} className={`${s.card} reveal`}>
              {item.badge && <span className={s.badge}>{item.badge}</span>}

              <button type="button" className={s.photo} onClick={() => onViewDetails(item)} aria-label={`View ${item.title}`}>
                <img src={item.image} alt={item.title} loading="lazy" onError={fallback} />
              </button>

              <div className={s.info}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{[item.weight, item.servings].filter(Boolean).join(" · ") || item.desc}</p>
                </div>
                <strong>{item.price}</strong>
                <button type="button" className={s.order} onClick={() => onOrder(item)}>Order</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
