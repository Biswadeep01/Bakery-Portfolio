
import Link from "next/link";
import { siteConfig } from "@/config/site";
import VisitorCounter from "./VisitorCounter";
import s from "./Footer.module.css";

const links = [
  ["/", "Home"],
  ["/#about", "Our Story"],
  ["/gallery", "Memories"],
  ["/bakery", "Inventory"],
  ["/#contact", "Enquiry"],
  ["/terms", "Terms & Policies"],
];

export default function Footer() {
  const message = encodeURIComponent(
    "Hello Layer Bites, I have an enquiry regarding your products."
  );

  const whatsapp = `https://wa.me/${siteConfig.contact.phone}?text=${message}`;

  return (
    <footer className={s.footer}>
      <div className="container">

        {/* WhatsApp CTA */}
        <div className={s.cta}>
          <h4>Planning a celebration?</h4>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-whatsapp me-2"></i>
            Order on WhatsApp
          </a>
        </div>

        {/* Footer Content */}
        <div className="row g-4">

          {/* Brand Information */}
          <div className="col-md-5">
            <h5>{siteConfig.name} | Burdwan</h5>

            <p>
              Freshly baked cakes, pastries &amp; cookies.
              Custom orders for your special moments.
            </p>

            <p>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </p>

            {/* Social Links */}
            <div className={s.social}>
              <a
                href={siteConfig.social.facebook}
                aria-label="Facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>

              <a
                href={siteConfig.social.instagram}
                aria-label="Instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          <div className="col-md-3">
            <h5>Quick Links</h5>

            <ul className={s.links}>
              {links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div className="col-md-4">
            <h5>Locate Us</h5>

            <div className={s.map}>
              <iframe
                title="Map to our bakery"
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d916.5139611237591!2d87.86966002840877!3d23.241054830961666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjPCsDE0JzI3LjgiTiA4N8KwNTInMTMuMSJF!5e0!3m2!1sen!2sin!4v1771527684742!5m2!1sen!2sin"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>

            <p className="mt-2">
              {siteConfig.contact.address}
              <br />
              Bardhaman (Burdwan), West Bengal - 713101
            </p>
          </div>

        </div>

        {/* Copyright and Visitor Counter */}
        <div className={s.bottom}>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">

            {/* Copyright */}
            <span>
              © {new Date().getFullYear()} {siteConfig.name}.
              All Rights Reserved. | Designed by Biswadeep
            </span>

            {/* Visitor Counter */}
              <strong style={{ color: "var(--accent-gold)" }}>
                <VisitorCounter />
              </strong>
          </div>
        </div>
      </div>
    </footer>
  );
}
