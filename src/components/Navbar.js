"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import s from "./Navbar.module.css";

const links = [
  ["/", "Home"], ["/gallery", "Gallery"], ["/#special", "Offers"],
  ["/bakery", "Shops"], ["/#contact", "Contact"],
];

export default function Navbar() {
  const path = usePathname();
  const [top, setTop] = useState(true);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("home");

  useEffect(() => {
    const check = () => setTop(window.scrollY < 80);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  // Highlight the link for the section currently on screen (homepage only)
  useEffect(() => {
    if (path !== "/") return;
    const spy = () => {
      const line = window.innerHeight * 0.4;
      let current = "home";
      ["about", "special", "contact"].forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      // "About" has no link of its own, so it counts as Home
      setSection(current === "about" ? "home" : current);
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", spy);
    return () => {
      window.removeEventListener("scroll", spy);
      window.removeEventListener("resize", spy);
    };
  }, [path]);

  const isActive = (href) =>
    path === "/" ? href === (section === "home" ? "/" : `/#${section}`) : href === path;

  return (
    <nav className={`navbar navbar-expand-lg fixed-top ${s.bar}`}>
      <div className={`container ${s.pill} ${top && !open ? "" : s.solid}`}>
        <Link className={`navbar-brand ${s.logo}`} href="/">
          <Image src="/assets/LOGO.jpg" alt="Layer Bites" width={50} height={50} />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="navbarNav"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon" style={{ filter: "invert(1)" }}></span>
        </button>
        <div className={`collapse navbar-collapse ${open ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {links.map(([href, label]) => (
              <li className="nav-item" key={href}>
                <Link
                  className={`nav-link ${isActive(href) ? "active" : ""}`}
                  aria-current={isActive(href) ? "true" : undefined}
                  href={href}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}