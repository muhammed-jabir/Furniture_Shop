import React from 'react';

function About() {
  return (
    <div id="about" className="untree_co-section we-help-section">
      <div className="container">
        <div className="row justify-content-between">
          <div className="col-lg-7 mb-5 mb-lg-0">
            <div className="imgs-grid">
              <div className="grid grid-1">
                <img src="/images/img-grid-1.jpg" alt="About us" className="img-fluid" 
                  onError={(e) => e.target.src="/images/why-choose-us-img.jpg"} />
              </div>
              <div className="grid grid-2">
                <img src="/images/img-grid-2.jpg" alt="About us" className="img-fluid"
                  onError={(e) => e.target.src="/images/img-grid-1.jpg"} />
              </div>
              <div className="grid grid-3">
                <img src="/images/img-grid-3.jpg" alt="About us" className="img-fluid"
                  onError={(e) => e.target.src="/images/img-grid-2.jpg"} />
              </div>
            </div>
          </div>
          
          <div className="col-lg-5 ps-lg-5">
            <h2 className="section-title mb-4">About Furni</h2>
            <p className="mb-4">
              Welcome to Furni, where modern design meets exceptional craftsmanship. 
              Since our founding in 2010, we've been dedicated to creating furniture 
              that transforms spaces and enriches lives.
            </p>

            <p className="mb-4">
              Our philosophy is simple: beautiful furniture should be accessible, 
              durable, and sustainably made. We work with master artisans and use 
              only the finest materials to ensure every piece exceeds expectations.
            </p>

            <ul className="list-unstyled custom-list my-4">
              <li>100% Sustainable Materials</li>
              <li>Handcrafted by Master Artisans</li>
              <li>5-Year Quality Guarantee</li>
              <li>Free Design Consultation</li>
            </ul>
            
            <p className="mb-4">
              <strong>Our Team:</strong> 50+ designers, craftsmen, and customer service specialists
            </p>
            <p className="mb-4">
              <strong>Locations:</strong> Showrooms in 12 cities worldwide
            </p>
            
            <a href="#contact" className="btn btn-primary">Visit Our Showroom</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;