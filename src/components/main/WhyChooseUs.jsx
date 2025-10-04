import React from "react";

const whyChooseUsData = [
  {
    title: "Experienced & Skilled Team",
    description:
      "Our team of professionals brings years of expertise in design, construction, and project management, ensuring top-notch results for every project.",
    icon: "bi-people-fill",
  },
  {
    title: "Quality Craftsmanship",
    description:
      "We use high-quality materials and follow industry-best practices to deliver durable, aesthetically pleasing, and long-lasting renovations.",
    icon: "bi-tools",
  },
  {
    title: "Customer-Centric Approach",
    description:
      "Your vision is our priority. We work closely with you to understand your needs, preferences, and budget, creating spaces that reflect your unique style.",
    icon: "bi-hand-thumbs-up-fill",
  },
  {
    title: "On-Time & On-Budget",
    description:
      "We respect your time and investment, ensuring projects are completed efficiently without compromising quality or exceeding budgets.",
    icon: "bi-clock-fill",
  },
  {
    title: "Modern & Sustainable Solutions",
    description:
      "We incorporate eco-friendly materials and innovative designs, future-ready renovations that enhance both function and sustainability.",
    icon: "bi-recycle",
  },
];

const WhyChooseUs = () => {
  return (
    <div className="container my-3 my-lg-5">
      <h2 className="mil-h2 text-dark mil-muted mil-center">
               Quality<span className="mil-thin"> Construction.</span>
              </h2>
      <div className="row">
        {whyChooseUsData.map((item, index) => (
          <div key={index} className="col-md-4 my-3 my-lg-5">
            <div className="card shadow p-3 text-center">
              <i className={`bi ${item.icon} display-4 text-warning mb-3`}></i>
              <h5 className="card-title">{item.title}</h5>
              <p className="card-text">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyChooseUs;
