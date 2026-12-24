import ImageLoader from "./ImageLoader";
import { siteConfig } from "@/config/site";
import s from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={`section-padding ${s.about}`}>
      <div className="container">
        <div className="row align-items-center">
          
          {/* Left Side: Image */}
          <div className="col-md-6 mb-5 mb-md-0 reveal">
             <div className={s.visual}>
                <ImageLoader 
                    src="/assets/about.png" 
                    alt="Baker decorating cake" 
                    className={s.photo}
                    fallbackImage="/assets/placeholder.png"
                />
                <div className={s.badge}><strong>2017</strong>Baking since</div>
             </div>
          </div>

          {/* Right Side: Text */}
          <div className="col-md-6 ps-md-5">
            <h3 className="display-5 fw-bold mb-4 reveal">Baking Memories, <span className={s.accent}>One Layer at a Time</span></h3>
            <h4 className={`mb-3 ${s.kicker} reveal`}>Tradition meets Elegance</h4>
            <p className="text-muted reveal">
              At {siteConfig.name}, we believe that every bite should be a celebration. Based in the heart of Burdwan, 
              we are a renowned bakery dedicated to crafting the finest sweet experiences for our community and beyond.
              Founded with a passion for pastry, {siteConfig.name} has been serving the community with joyful experience and confectionery since 2010.</p>
            <p className="reveal">
              We strictly use the finest ingredients to ensure that every pastry, cookie, and cake is fresh, flavorful, and unforgettable.
              We are thrilled to offer our famous Thekua Box—crafted with love, tradition, and genuine festive flavors that take you back to your roots.
            </p>
            <p className="lead text-dark reveal">
              Celebrating a Milestone? From weddings and anniversaries to birthdays, we specialize in custom orders to make your special occasions truly sweet.</p>
            <div className={`mt-4 row ${s.features}`}>
              <div className="col-6 mb-3">
                <div className="d-flex align-items-center">
                  <i className="fas fa-leaf me-3 fs-3" style={{ color: 'var(--deep-green)' }}></i>
                  <div>
                    <strong>Organic</strong><br/>
                    <small className="text-muted">Local Sourcing</small>
                  </div>
                </div>
              </div>
              <div className="col-6 mb-3">
                <div className="d-flex align-items-center">
                  <i className="fas fa-heart me-3 fs-3" style={{ color: 'var(--primary-red)' }}></i>
                  <div>
                    <strong>Handmade</strong><br/>
                    <small className="text-muted">Baked Daily</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}