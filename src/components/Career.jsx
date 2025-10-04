import React, { useState } from "react";

const Career = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    status: "",
    position: "",
    message: "",
    startDate: "",
    coverLetter: "",
  });

  const [resume, setResume] = useState(null); // Store file separately
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [messageStatus, setMessageStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setResume(e.target.files[0]); // Store the file
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume) {
      setMessageStatus("Please upload your resume.");
      return;
    }

    setIsSubmitting(true);
    setMessageStatus("Uploading...");

    const formDataToSend = new FormData();
    Object.keys(formData).forEach((key) => {
      formDataToSend.append(key, formData[key]);
    });
    formDataToSend.append("resume", resume);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/career-form-submit",
        {
          method: "POST",
          body: formDataToSend,
        }
      );
      const data = await response.json();

      if (response.ok) {
        setMessageStatus(
          data.message || "Your application has been submitted successfully!"
        );
        console.log("response:", data.data);

        setFormData({
          name: "",
          email: "",
          phone: "",
          status: "",
          position: "",
          startDate: "",
          coverLetter: "",
        });
        setResume(null);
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
          className="container position-relative d-flex flex-column align-items-center opacity-100"
          data-aos="fade"
        >
          <h2>Career</h2>
          <ol>
            <li>
              <a href="/">Home</a>
            </li>
            <li>Career</li>
          </ol>
        </div>
      </div>

      {/* Contact Section */}
      <section id="contact" className="bg-white">
        <div className="container mil-p-120-90">
          <h2 className="mil-center mil-up">
            Let's Build Your <span className="mil-thin">Future with Us</span>
          </h2>
          <p className="text-muted text-center  mb-5">
            Consequatur libero assumenda est voluptatem est quidem illum et
            officia similique qui vel architecto accusamus fugit aut qui
            distinctio.
          </p>
          <form className="row align-items-center mt-5" onSubmit={handleSubmit}>
            <div className="col-lg-6 mil-up">
              <input
                className="mb-4"
                type="text"
                name="name"
                placeholder="What's your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-lg-6 mil-u">
              <input
                type="email"
                className="mb-4"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-lg-12 mil-u">
              <input
                type="phone"
                className="mb-4"
                name="phone"
                placeholder="Mobile Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-lg-12 mil-u">
              <input
                type="date"
                className="mb-4"
                name="startDate"
                placeholder="Earliest Start Date"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-lg-12 mil-u">
              <div className="position-relative">
                <select
                  className="form-contro mb-4"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  style={{ appearance: "none", paddingRight: "30px" }}
                >
                  <option value="">Designation</option>
                  <option value="Project Manager">Project Manager</option>
                  <option value="Site Supervisor">Site Supervisor</option>
                  <option value="Construction Worker">
                    Construction Worker
                  </option>
                  <option value="Renovation Specialist">
                    Renovation Specialist
                  </option>
                  <option value="Carpenter">Carpenter</option>
                  <option value="Electrician">Electrician</option>
                  <option value="Plumber">Plumber</option>
                  <option value="HVAC Technician">HVAC Technician</option>
                  <option value="Interior Designer">Interior Designer</option>
                  <option value="Architect">Architect</option>
                  <option value="Estimator">Estimator</option>
                  <option value="Draftsperson">Draftsperson</option>
                  <option value="General Labourer">General Labourer</option>
                  <option value="Painter">Painter</option>
                  <option value="Flooring Specialist">
                    Flooring Specialist
                  </option>
                  <option value="Mason">Mason</option>
                  <option value="Roofer">Roofer</option>
                  <option value="Drywall Installer">Drywall Installer</option>
                  <option value="Tiler">Tiler</option>
                  <option value="Procurement Specialist">
                    Procurement Specialist
                  </option>
                </select>
                <i
                  className="bi bi-chevron-down position-absolute"
                  style={{
                    right: "10px",
                    top: "30%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                    borderTop: "1px solid white",
                  }}
                ></i>
              </div>
            </div>
            <div className="col-lg-12 mil-u">
              <div className="position-relative">
                <select
                  className="form-contro mb-4"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  style={{ appearance: "none", paddingRight: "30px" }}
                >
                  <option value="">Employment Status</option>
                  <option value="Full-Time">Full-Time</option>
                  <option value="Part-Time">Part-Time</option>
                  <option value="Contract">Contract</option>
                  <option value="Temporary">Temporary</option>
                  <option value="On-Call">On-Call</option>
                </select>
                <i
                  className="bi bi-chevron-down position-absolute"
                  style={{
                    right: "10px",
                    top: "30%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                    borderTop: "1px solid white",
                  }}
                ></i>
              </div>
            </div>
            <div className="col-lg-12 mil-up">
              <input
                type="file"
                name="resume"
                className="form-contro mb-4"
                onChange={handleFileChange}
                required
              />
            </div>

            <div className="col-lg-12 mil-up">
              <textarea
                name="coverLetter"
                className="mb-4"
                placeholder="Introduce yourself and explain why you're fit for this job"
                value={formData.coverLetter}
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
    </>
  );
};

export default Career;
