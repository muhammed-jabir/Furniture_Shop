import React from 'react';

function Services() {
  const services = [
    {
      icon: '/images/truck.svg',
      title: 'Free Shipping',
      description: 'Enjoy free shipping on all orders over $100. Fast delivery guaranteed.'
    },
    {
      icon: '/images/support.svg',
      title: '24/7 Support',
      description: 'Our customer service team is available round the clock to assist you.'
    },
    {
      icon: '/images/return.svg',
      title: 'Easy Returns',
      description: 'Not satisfied? Return any item within 30 days for a full refund.'
    },
    {
      icon: '/images/bag.svg',
      title: 'Assembly Service',
      description: 'Professional assembly available for all furniture purchases.'
    },
    {
      icon: '/images/design.svg',
      title: 'Interior Design',
      description: 'Free design consultation with our expert interior designers.'
    },
    {
      icon: '/images/warranty.svg',
      title: '5-Year Warranty',
      description: 'Comprehensive warranty covering all manufacturing defects.'
    }
  ];

  return (
    <div id="services" className="why-choose-section">
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-12">
            <h2 className="section-title text-center mb-4">Our Services</h2>
            <p className="text-center mb-5">
              We provide comprehensive services to ensure your furniture shopping experience is seamless and enjoyable.
            </p>
          </div>
        </div>

        <div className="row my-5">
          {services.map((service, index) => (
            <div key={index} className="col-6 col-md-6 col-lg-4 mb-4">
              <div className="feature">
                <div className="icon">
                  <img 
                    src={service.icon} 
                    alt={service.title} 
                    className="img-fluid"
                    onError={(e) => {
                      // Fallback to generic icon
                      e.target.src = "/images/support.svg";
                    }}
                  />
                </div>
                <h3>{service.title}</h3>
                <p className="mb-0">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="row mt-5">
          <div className="col-lg-12">
            <div className="bg-light p-5 rounded">
              <h3 className="mb-4">Custom Furniture Solutions</h3>
              <p className="mb-4">
                Need something unique? Our custom furniture design service allows you to 
                create bespoke pieces tailored to your specific needs, space, and style. 
                Work directly with our designers to bring your vision to life.
              </p>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <h5 className="text-primary">✓ Free Consultation</h5>
                  <p>One-on-one design session</p>
                </div>
                <div className="col-md-4 mb-3">
                  <h5 className="text-primary">✓ 3D Visualization</h5>
                  <p>See your design before purchase</p>
                </div>
                <div className="col-md-4 mb-3">
                  <h5 className="text-primary">✓ Lifetime Support</h5>
                  <p>We stand by our craftsmanship</p>
                </div>
              </div>
              <a href="#contact" className="btn btn-secondary">Schedule Consultation</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;