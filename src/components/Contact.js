"use client";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import s from "./Contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    type: "1", 
    message: ""
  });
  
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: null });
  };

  const validate = () => {
    let tempErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
        tempErrors.name = "Name is required";
        isValid = false;
    }
    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.phone.trim()) {
        tempErrors.phone = "Phone number is required";
        isValid = false;
    } else if (!formData.phone.match(phoneRegex)) {
        tempErrors.phone = "Please enter a valid 10-digit phone number";
        isValid = false;
    }

    if (!formData.message.trim()) {
        tempErrors.message = "Message cannot be empty";
        isValid = false;
    }
    setErrors(tempErrors);
    return isValid;
  };

  // Helper to make the message readable
  const getInquiryLabel = (val) => {
      switch(val) {
          case "1": return "Birthday Order";
          case "2": return "Anniversary Order";
          case "3": return "Corporate Event";
          case "4": return "General Query";
          default: return "General Query";
      }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
        const phoneNumber = siteConfig.contact.phone; // Use the phone number from siteConfig
        const inquiryType = getInquiryLabel(formData.type);

        // Construct the message
        const whatsappMessage = `
*New Inquiry from Website!*
---------------------------
Name: ${formData.name}
Phone: ${formData.phone}
Type: ${inquiryType}
Message:
${formData.message}
        `.trim();
        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank');

        setIsSuccess(true);
        setFormData({ name: "", phone: "", type: "1", message: "" });
        setTimeout(() => setIsSuccess(false), 5000);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className={`row ${s.card}`}>
          
          {/* Form Side */}
          <div className="col-lg-7 p-4 p-md-5">
            <h2 className={`display-5 fw-bold mb-2 ${s.title}`}>Get in Touch</h2>
            <p className="mb-4">Tell us what you are celebrating.</p>
            
            {/* Success Alert */}
            {isSuccess && (
                <div className="alert alert-success d-flex align-items-center" role="alert">
                    <i className="fas fa-check-circle me-2"></i>
                    <div>Opening WhatsApp. Press send there to reach us.</div>
                </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="row g-3">
                <div className="col-md-6 reveal">
                  <input 
                    type="text" name="name" aria-label="Your name"
                    className={`form-control ${errors.name ? "is-invalid" : ""}`} 
                    placeholder="Your Name" 
                    value={formData.name}
                    onChange={handleChange}
                  />
                  <div className="invalid-feedback">{errors.name}</div>
                </div>
                <div className="col-md-6 reveal">
                  <input 
                    type="tel" name="phone" aria-label="Your phone"
                    className={`form-control ${errors.phone ? "is-invalid" : ""}`} 
                    placeholder="Your phone" 
                    value={formData.phone}
                    onChange={handleChange}
                  />
                   <div className="invalid-feedback">{errors.phone}</div>
                </div>
                <div className="col-12 reveal">
                  <div className={s.chips} role="radiogroup" aria-label="Inquiry type">
                    {["1", "2", "3", "4"].map((v) => (
                      <label key={v} className={s.chip}>
                        <input type="radio" name="type" value={v} checked={formData.type === v} onChange={handleChange} />
                        <span>{getInquiryLabel(v)}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="col-12 reveal">
                  <textarea 
                    name="message" aria-label="Message"
                    className={`form-control ${errors.message ? "is-invalid" : ""}`} 
                    rows="5" 
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                   <div className="invalid-feedback">{errors.message}</div>
                </div>
                <div className="col-12 reveal">
                  <button type="submit" className="btn btn-custom w-100">
                    Send Message <i className="fab fa-whatsapp ms-1"></i>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Info Side */}
          <div className={`col-lg-5 p-4 p-md-5 d-flex flex-column justify-content-center ${s.info} reveal`}>
            <h3>Contact Info</h3>
            <p className="mb-4 reveal">We'd love to hear from you.</p>
            <a className={s.item} target="_blank" rel="noreferrer"
               href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${siteConfig.name}, ${siteConfig.contact.address}, ${siteConfig.contact.locality}`)}`}>
              <i className="fas fa-map-marker-alt"></i>
              <span>{siteConfig.contact.address}<br/>{siteConfig.contact.locality}, {siteConfig.contact.state} {siteConfig.contact.pincode}</span>
            </a>
            <a className={s.item} href={`tel:+${siteConfig.contact.phone}`}>
              <i className="fas fa-phone"></i><span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <a className={s.item} href={`https://wa.me/${siteConfig.contact.phone}`} target="_blank" rel="noreferrer">
              <i className="fab fa-whatsapp"></i><span>{siteConfig.contact.phoneDisplay} (WhatsApp)</span>
            </a>
            <a className={s.item} href={`mailto:${siteConfig.contact.email}`}>
              <i className="fas fa-envelope"></i><span>{siteConfig.contact.email}</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}