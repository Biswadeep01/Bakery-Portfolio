"use client";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { currentPromo } from "@/data/promoData";
import s from "./PromoPopup.module.css";

const KEY = "promoSeen";

export default function PromoPopup() {
  const dialog = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!currentPromo.isActive) return;
    try {
      if (sessionStorage.getItem(KEY)) return; // once per visit
    } catch {}
    const timer = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!show) return;
    dialog.current.showModal();
    try { sessionStorage.setItem(KEY, "1"); } catch {}
  }, [show]);

  if (!show) return null;

  const close = () => setShow(false);
  const claim = () => {
    window.open(`https://wa.me/${siteConfig.contact.phone}?text=${encodeURIComponent(currentPromo.whatsappMessage)}`, "_blank");
    close();
  };

  return (
    <dialog
      ref={dialog}
      className={s.popup}
      aria-labelledby="promo-title"
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <div className={s.card}>
        <button type="button" className={s.close} onClick={close} aria-label="Close offer">✕</button>
        <img src={currentPromo.image} alt="" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/assets/placeholder.png"; }} />
        <div className={s.text}>
          <span>Limited Offer</span>
          <h4 id="promo-title">{currentPromo.title}</h4>
          <p>{currentPromo.subtitle}</p>
          <button type="button" onClick={claim}>
            Claim Offer <i className="fab fa-whatsapp ms-1"></i>
          </button>
        </div>
        {/* The bar is the timer: hovering or touching pauses both */}
        <div className={s.bar} onAnimationEnd={close} />
      </div>
    </dialog>
  );
}
