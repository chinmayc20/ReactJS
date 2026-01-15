import React from "react";

const Services = () => {
  const services = [
    { name: "Bridal Makeup - Reception Makeup", price: "₹15000" },
    { name: "Only Reception Makeup", price: "₹8000" },
    { name: "Engagement Makeup", price: "₹8000" },
    { name: "Sider Makeup", price: "₹2000" },
    { name: "Baby shower Makeup", price: "₹4000" },
    { name: "Party Makeup", price: "₹3000" },
  ];

  return (
    <div className="section-card">
      <h2>Our Services & Prices</h2>

      <div className="services-container">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <h3>{service.name}</h3>
            <p className="price">{service.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
