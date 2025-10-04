import React, { useState } from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [messageStatus, setMessageStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessageStatus("Loading...");

    try {
      const response = await fetch(
        "https://shrishtiitmt.com/api/contact-form-submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json(); // Parse JSON response

      if (response.ok) {
        setMessageStatus(
          data.message || "Your message has been sent successfully!"
        );

        setFormData({
          name: "",
          email: "",
          description: "",
        });
      } else {
        setMessageStatus(
          data.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setMessageStatus("Error submitting the form.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Breadcrumbs */}
      <div
        className="breadcrumbs d-flex align-items-center"
        style={{ backgroundImage: 'url("assets/img/breadcrumbs-bg.jpg")' }}
      >
        <div
          className="container position-relative d-flex flex-column align-items-center"
          data-aos="fade"
        >
          <h2>Get in touch</h2>
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>Contact</li>
          </ol>
        </div>
      </div>

      {/* Contact Section */}
      <section id="contact" className="contact bg-light">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row">
            <div className="col-lg-4 col-md-4">
              <div className="p-5 info-item d-flex flex-column justify-content-center align-items-center">
                <i className="bi bi-map text-dark"></i>
                <h3>Mailing Address</h3>
                <p className="text-center">
                  17 Worthington Ave Suite 155 8, Brampton, ON L7A 2Y7, Canada
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-12">
              <div className="p-5 info-item d-flex flex-column justify-content-center align-items-center">
                <i className="bi bi-envelope text-dark"></i>
                <h3>Email Us</h3>
                <p>info@jjrenovations.ca</p>
                <p>contact@jjrenovations.ca</p>
              </div>
            </div>

            <div className="col-lg-4 col-md-12">
              <div className="p-5 info-item d-flex flex-column justify-content-center align-items-center">
                <i className="bi bi-telephone text-dark"></i>
                <h3>Call Us</h3>
                <p>(437) 238-9117</p>
                <br />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="py-5 bg-light">
        <div className="" data-aos="fade-up" data-aos-delay="100">
          <div className="col-lg-12">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2885.162515676423!2d-79.75107502465728!3d43.68638465028516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b158e5fc26ea7%3A0x79846fbe170ea319!2s20%20Haslemere%20Ave%2C%20Brampton%2C%20ON%20L6W%202X4%2C%20Canada!5e0!3m2!1sen!2sin!4v1738246159335!5m2!1sen!2sin"
              frameBorder="0"
              style={{ border: 0, width: "100%", height: "500px" }}
              allowFullScreen
              title="Google Maps"
            ></iframe>
          </div>
        </div>
      </div>

      <section id="contact" className="bg-white">
        <div className="container mil-p-120-90">
          <h2 className="mil-center mil-up mil-mb-120">
            Let's <span className="mil-thin">Talk</span>
          </h2>
          <form className="row align-items-center" onSubmit={handleSubmit}>
            <div className="col-lg-6 mil-up">
              <input
                type="text"
                name="name"
                placeholder="What's your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-lg-6 mil-up">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-lg-12 mil-up">
              <textarea
                placeholder="Tell us about our project"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-lg-12">
              <div className="text-center">
                <button
                  type="submit"
                  className="mil-button  mx-auto"
                  disabled={isSubmitting}
                >
                  <span>
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </span>
                </button>
              </div>
            </div>
            <div className="col-lg-12 my-3">
              {messageStatus && (
                <div className="status-message">{messageStatus}</div>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* <section className="bg-light">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="col-lg-12 bg-white p-5 careerForm2 shadow">
            <form
              onSubmit={handleSubmit}
              className="php-email-form"
              // role="form"
            >
              <div className="row gy-4">
                <div className="col-lg-6 form-group">
                  <input
                    type="text"
                    name="name"
                    className="form-control my-2"
                    id="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-lg-6 form-group">
                  <input
                    type="email"
                    className="form-control my-2"
                    name="email"
                    id="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  className="form-control my-2"
                  name="subject"
                  id="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  className="form-control my-2"
                  name="message"
                  rows="5"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <div className="my-3">
                {messageStatus && (
                  <div
                    className={
                      messageStatus === "Loading"
                        ? "loading"
                        : messageStatus ===
                          "Your message has been sent. Thank you!"
                        ? "sent-message"
                        : "error-message"
                    }
                  >
                    {messageStatus}
                  </div>
                )}
              </div>
              <div className="text-center">
                <button
                  className="btn btn-warning"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section> */}
    </>
  );
};

export default Contact;
