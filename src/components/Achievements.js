"use client";
import { useEffect, useRef, useState } from "react";
import { achievementsData } from "@/data/achievementsData";
import { siteConfig } from "@/config/site";
import s from "./Achievements.module.css";

const OCCASIONS = ["Birthday", "Anniversary", "Special Day"];
const EMPTY = { name: "", occasion: OCCASIONS[0], date: "", note: "" };
const iso = (d) => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export default function Achievements() {
  const track = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [today, setToday] = useState("");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const now = new Date();
    setToday(iso(now));
    now.setDate(now.getDate() + 1); // orders need 24 hours' notice
    setMinDate(iso(now));
  }, []);

  const scroll = (dir) => {
    const card = track.current?.firstElementChild;
    if (card) track.current.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setSent(false);
  };

  const submit = (e) => {
    e.preventDefault();
    const found = {};
    if (form.name.trim().length < 2) found.name = "Please enter your name";
    if (!form.date) found.date = "Please choose a date";
    else if (form.date < minDate) found.date = "Choose tomorrow or a later date";
    setErrors(found);
    if (Object.keys(found).length) return;

    const niceDate = new Date(`${form.date}T00:00`).toLocaleDateString("en-IN", { dateStyle: "long" });
    const message = [
      "*Special Date Request from Website!*",
      "---------------------------",
      `Name: ${form.name.trim()}`,
      `Occasion: ${form.occasion}`,
      `Date: ${niceDate}`,
      form.note.trim() && `Note: ${form.note.trim()}`,
    ].filter(Boolean).join("\n");

    window.open(`https://wa.me/${siteConfig.contact.phone}?text=${encodeURIComponent(message)}`, "_blank");
    setForm(EMPTY);
    setSent(true);
  };

  const days = form.date && today ? Math.round((new Date(form.date) - new Date(today)) / 86400000) : 0;

  return (
    <div className={s.layout}>
      <div className={`${s.story} reveal-left`}>
        <div className={s.head}>
          <div>
            <span className={s.tag}>Our Journey</span>
            <h2 className="display-5 fw-bold mb-2 reveal">Milestones &amp; Memories</h2>
          </div>
          <div className={s.arrows}>
            <button type="button" aria-label="Previous" onClick={() => scroll(-1)}>&#8592;</button>
            <button type="button" aria-label="Next" onClick={() => scroll(1)}>&#8594;</button>
          </div>
        </div>

        <div className={s.track} ref={track}>
          {achievementsData.map((item) => (
            <article key={item.id} className={s.card}>
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/assets/placeholder.png"; }}
              />
              <div>
                <strong>{item.year}</strong>
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <form className={`${s.form} reveal`} onSubmit={submit} noValidate>
        <h3>Save your special day</h3>
        <p>We&apos;ll help you plan the cake.</p>

        <label htmlFor="sd-name">Your name</label>
        <input id="sd-name" name="name" value={form.name} onChange={change} aria-invalid={!!errors.name} />
        {errors.name && <small role="alert">{errors.name}</small>}

        <label htmlFor="sd-occasion">Occasion</label>
        <select id="sd-occasion" name="occasion" value={form.occasion} onChange={change}>
          {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
        </select>

        <label htmlFor="sd-date">Date</label>
        <input id="sd-date" type="date" name="date" min={minDate} value={form.date} onChange={change} aria-invalid={!!errors.date} />
        {errors.date && <small role="alert">{errors.date}</small>}
        {days > 0 && <em>{days} day{days > 1 ? "s" : ""} to go!</em>}

        <label htmlFor="sd-note">Note (optional)</label>
        <textarea id="sd-note" name="note" rows="2" maxLength="200" value={form.note} onChange={change} />

        <button type="submit"><i className="fab fa-whatsapp me-2"></i>Send on WhatsApp</button>
        {sent && <p role="status">WhatsApp is opening. Press send there to reach us.</p>}
      </form>
    </div>
  );
}
