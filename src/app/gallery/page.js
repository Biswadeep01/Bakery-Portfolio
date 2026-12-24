"use client";
import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabaseClient";
import { SUPABASE_CONFIG } from "@/data/cakeData";
import WhatsAppBtn from "@/components/WhatsAppBtn";
import s from "./gallery.module.css";

const FOLDER = "Gallery"; // folder inside your Supabase bucket
const FALLBACK = "/assets/placeholder.png";
const placeholders = Array.from({ length: 7 }, (_, i) => ({ src: FALLBACK, alt: `Photo coming soon ${i + 1}` }));

const useFallback = (e) => {
  if (!e.currentTarget.src.endsWith(FALLBACK)) e.currentTarget.src = FALLBACK;
};

export default function Gallery() {
  const [photos, setPhotos] = useState(null); // null = loading
  const [active, setActive] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const bucket = supabase.storage.from(SUPABASE_CONFIG.bucket);
        const { data, error } = await bucket.list(FOLDER, {
          limit: 60,
          sortBy: { column: "created_at", order: "desc" },
        });
        if (error) throw error;
        const list = data
          .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f.name))
          .map((f) => ({
            src: bucket.getPublicUrl(`${FOLDER}/${f.name}`).data.publicUrl,
            alt: f.name.replace(/\.\w+$/, "").replace(/[-_]+/g, " "),
          }));
        setPhotos(list.length ? list : placeholders);
      } catch (err) {
        console.error("Gallery load failed:", err.message);
        setPhotos(placeholders);
      }
    })();
  }, []);

  const open = (photo) => {
    setActive(photo);
    dialog.current.showModal();
  };

  return (
    <main className={s.page}>
      <Navbar />
      <div className={s.backdrop} aria-hidden="true" />

      <header className={s.hero}>
        <div className={s.glass}>
          <h1>Our Gallery</h1>
          <p>Cakes, bakes and happy moments from our kitchen.</p>
        </div>
      </header>

      <div className={s.grid}>
        {(photos ?? placeholders).map((p, i) => (
          <button key={p.alt + i} className={s.tile} onClick={() => open(p)} disabled={!photos}>
            <img src={p.src} alt={p.alt} loading="lazy" onError={useFallback} />
            <span className={s.caption}>{p.alt}</span>
          </button>
        ))}
      </div>

      <dialog ref={dialog} className={s.lightbox} onClick={() => dialog.current.close()}>
        {active && <img src={active.src} alt={active.alt} onError={useFallback} />}
        <button>Close</button>
      </dialog>

      <Footer />
      <WhatsAppBtn />
    </main>
  );
}
