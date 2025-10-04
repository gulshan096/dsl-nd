import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactUsPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    subject: "",
    mobile: "",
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
        toast.success(
          data.message || "Your message has been sent successfully!"
        );
        setMessageStatus(
          data.message || "Your message has been sent successfully!"
        );

        setFormData({
          firstName: "",
          lastName: "",
          subject: "",
          mobile: "",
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
      <ToastContainer />
      <div id="inquire"></div>
      <div id="contact" className="gradient-1 py-5">
        <div className="py-5">
          <div className="mil-complex-text justify-content-center mil-up">
            <h2
              className={`mil-h2 mil-muted mil-center text-orange `}
              data-aos="fade-up"
              data-aos-delay={200}
            >
              Contact <span className="mil-thin">Us</span>
            </h2>
          </div>

          <section id="contact">
            <div className="container" data-aos="fade-up" data-aos-delay={400}>
              <h2 className="mil-startmil-up mil-mb-60 text-orange">
                Let's <span className="mil-thin">Talk</span>
              </h2>
              <form className="row align-items-center" onSubmit={handleSubmit}>
                <div className="col-lg-6 mil-up">
                  <input
                    className="bg-transparent form-input "
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-lg-6 mil-up">
                  <input
                    className="bg-transparent form-input "
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-lg-6 mil-up">
                  <input
                    className="bg-transparent form-input"
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-lg-6 mil-up">
                  <input
                    className="bg-transparent form-input"
                    type="phone"
                    name="mobile"
                    placeholder="Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-lg-12 mil-up">
                  <input
                    className="bg-transparent form-input "
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-lg-12 mil-up">
                  <textarea
                    className="bg-transparent form-input"
                    placeholder="Description"
                    rows={2}
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-lg-12 mt-2">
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
                {/* <div className="col-lg-12 my-3">
                  {messageStatus && (
                    <div className="status-message text-white">
                      {messageStatus}
                    </div>
                  )}
                </div> */}
              </form>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="contact pt-0">
            <div className="container">
              <div className="row gap-5 gap-lg-0">
                <div
                  className="col-12 col-md-6 col-lg-4 mx-auto"
                  data-aos="fade-up"
                  data-aos-delay={200}
                >
                  <div className="p-5 info-item bg-dark border border-2 rounded-2 text-white d-flex flex-column justify-content-center align-items-center">
                    <i className="bi bi-geo-alt text-orange"></i>
                    <h3 className="text-orange">Current Location</h3>
                    <p className="">
                      Divine steels limited, D-Wing, 10th floor, Darden Avenue
                      Tower, plot no 20 & 21, Ohio Street, Dar es Salaam,
                      Tanzania.
                    </p>
                  </div>
                </div>

                <div
                  className="col-12 col-md-6 col-lg-4 mx-auto"
                  data-aos="fade-up"
                  data-aos-delay={500}
                >
                  <div className="p-5 info-item bg-dark border border-2 rounded-2 text-white d-flex flex-column justify-content-center align-items-center">
                    <i className="bi bi-envelope text-orange"></i>
                    <h3 className="text-orange">Email Us</h3>
                    <p>info@divinegrouptz.com</p>
                    <br />
                    <br />
                  </div>
                </div>

                <div
                  className="col-12 col-md-6 col-lg-4 mx-auto"
                  data-aos="fade-up"
                  data-aos-delay={800}
                >
                  <div className="p-5 info-item bg-dark border border-2 rounded-2 text-white d-flex flex-column justify-content-center align-items-center">
                    <i className="bi bi-telephone text-orange"></i>
                    <h3 className="text-orange">Call Us</h3>
                    <small className="d-block fw-bold mt-2">
                      <img
                        style={{ width: "25px" }}
                        className="mx-2"
                        src="https://navdurgagroup.in/images/Indian.png"
                        alt=""
                      />{" "}
                      +(91) 9752411077
                    </small>
                    <small className="d-block fw-bold mt-3">
                      <img
                        style={{ width: "25px" }}
                        className="mx-2"
                        src="https://navdurgagroup.in/images/tanzania.png"
                        alt=""
                      />{" "}
                      +(255) 748445766
                    </small>
                  </div>
                </div>
              </div>
            </div>

            <div className="container mt-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.634898987493!2d39.28977379999999!3d-6.8141848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4b97b167ff09%3A0xd2bbae6036423716!2sPSSSF%20Tower%20Building!5e0!3m2!1sen!2sin!4v1740742100962!5m2!1sen!2sin"
                width="100%"
                height="450"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default ContactUsPage;
