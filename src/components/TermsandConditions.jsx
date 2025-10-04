import React from "react";
import { Link } from "react-router-dom";

const TermsandConditions = () => {
  return (
    <>
      
      <div
        className="breadcrumbs d-flex align-items-center"
        style={{ backgroundImage: 'url("assets/img/breadcrumbs-bg.jpg")' }}
      >
        <div
          className="container position-relative d-flex flex-column align-items-center"
          data-aos="fade"
        >
          <h2>Terms and Conditions</h2>
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>Terms and Conditions</li>
          </ol>
        </div>
      </div>

      {/* Terms and Conditions Section */}
      <div className="container my-5">
        {/* <h1 className="text-center mb-4">Terms and Conditions</h1> */}
        <h3>J&J Renovations Inc.</h3>

        <div className="mt-4">
          <h4>1. Introduction</h4>
          <p>
            Welcome to J&J Renovations Inc. These Terms and Conditions govern
            your use of our services, website, and any agreements entered into
            with us. By engaging with J&J Renovations Inc., you acknowledge and
            agree to comply with the terms outlined below. These terms are
            designed to protect both the company and our clients, ensuring a
            smooth and transparent working relationship. We reserve the right to
            amend or modify these terms at any time, and continued use of our
            services constitutes acceptance of any updates.
          </p>
        </div>

        <div className="mt-4">
          <h4>2. Scope of Services</h4>
          <p>
            J&J Renovations Inc. specializes in a wide range of construction and
            renovation services. Our expertise includes, but is not limited to,
            home makeovers, full-scale commercial renovations, custom remodeling
            projects, and interior and exterior enhancements. We provide
            tailored solutions that align with your vision, style, and budget.
            Every project we undertake is executed with precision,
            professionalism, and a commitment to delivering outstanding results.
            The scope of work for each project is defined in a detailed
            contract, outlining all deliverables, timelines, and financial
            agreements to ensure clarity and accountability.
          </p>
        </div>

        <div className="mt-4">
          <h4>3. Estimates and Payments</h4>
          <p>
            All project estimates provided by J&J Renovations Inc. are based on
            an initial assessment and may be subject to changes depending on
            additional requirements or unforeseen circumstances. A deposit is
            required before any work commences, with subsequent payments due as
            per the agreed-upon schedule outlined in the contract. Clients are
            responsible for ensuring timely payments to avoid any delays in the
            project. Late payments may result in penalties or an adjusted
            timeline for completion. All financial transactions must be
            completed through the accepted payment methods specified in the
            agreement.
          </p>
        </div>

        <div className="mt-4">
          <h4>4. Project Timelines</h4>
          <p>
            We aim to complete all projects within the estimated timeframe;
            however, several factors can impact progress, including weather
            conditions, material availability, permit approvals, and changes
            requested by the client. In such instances, we will communicate any
            delays and provide revised completion dates. Any modifications to
            the project scope or additional work requested by the client must be
            documented and may result in changes to the original cost and
            deadline. We encourage open communication to ensure a seamless and
            efficient workflow.
          </p>
        </div>

        <div className="mt-4">
          <h4>5. Client Responsibilities</h4>
          <p>
            Clients play an essential role in the successful execution of their
            renovation projects. It is the client's responsibility to provide
            access to the project site and ensure compliance with all necessary
            local regulations. Clients must obtain any required permits unless
            an agreement is made for J&J Renovations Inc. to handle the process.
            Any concerns or requested modifications should be communicated in
            writing to maintain a record of all project-related discussions.
            Clients should also ensure that the site is safe and free from
            obstructions that may hinder progress.
          </p>
        </div>

        <div className="mt-4">
          <h4>6. Materials and Warranty</h4>
          <p>
            J&J Renovations Inc. is committed to using high-quality materials to
            ensure durability and superior craftsmanship. However, warranties on
            materials are subject to the policies of individual manufacturers,
            and we cannot be held liable for defects or issues that arise from
            third-party products. Our workmanship is covered under a limited
            warranty for a period of [X] months from the completion of the
            project. This warranty excludes damage resulting from normal wear
            and tear, misuse, or modifications made by third parties after
            project completion. Any warranty claims must be submitted in
            writing, along with supporting documentation.
          </p>
        </div>

        <div className="mt-4">
          <h4>7. Liability and Indemnification</h4>
          <p>
            While we take every precaution to ensure the highest standards of
            quality and safety, J&J Renovations Inc. is not liable for damages
            caused by structural deficiencies, unforeseen site conditions, or
            the work of subcontractors not directly employed by us. Clients
            agree to indemnify and hold J&J Renovations Inc. harmless from any
            claims, liabilities, or damages arising from project modifications
            or additional work completed outside the agreed scope. We strongly
            encourage clients to carry appropriate insurance coverage for their
            property during renovations.
          </p>
        </div>

        <div className="mt-4">
          <h4>8. Cancellations and Refunds</h4>
          <p>
            Clients may cancel a project; however, cancellation fees may apply
            depending on the stage of work completed. If a project is terminated
            after the contract is signed, J&J Renovations Inc. reserves the
            right to charge for work completed up to that point, including costs
            of materials, labor, and any applicable administrative fees. Refunds
            for incomplete work will be assessed based on the value of work
            performed and expenses incurred. Clients are encouraged to review
            all terms before proceeding with project commitments.
          </p>
        </div>

        <div className="mt-4">
          <h4>9. Privacy Policy</h4>
          <p>
            Protecting client privacy is of utmost importance to us. All
            personal and project-related information provided to J&J Renovations
            Inc. is kept confidential and used solely for communication and
            service-related purposes. We do not sell or share client information
            with third parties without explicit consent. Clients may request
            access to their stored information and update or remove their
            details upon request.
          </p>
        </div>

        <div className="mt-4">
          <h4>10. Dispute Resolution</h4>
          <p>
            In the event of a dispute, both parties agree to attempt resolution
            through direct negotiation. If an agreement cannot be reached,
            mediation or arbitration may be pursued before any legal action is
            taken. Any legal proceedings shall be governed by the laws of [Your
            Province/State], and disputes will be handled in the jurisdiction of
            [Your Province/State] courts. We encourage all clients to discuss
            concerns openly to facilitate a positive resolution.
          </p>
        </div>

        <div className="mt-4">
          <h4>11. Changes to Terms and Conditions</h4>
          <p>
            J&J Renovations Inc. reserves the right to update these terms at any
            time. Any significant changes will be communicated to clients before
            implementation. Continued engagement with our services after updates
            implies acceptance of the revised terms. We recommend clients review
            these terms periodically to stay informed.
          </p>
        </div>

        <div className="mt-5">
          <h5>For any questions or concerns, please contact us at:</h5>
          <p>
            📧 Email:{" "}
            <Link to="mailto:info@jjrenovations.ca">info@jjrenovations.ca</Link>
            <br />
            🌐 Website:{" "}
            <Link to="https://jjrenovations.ca" target="_blank">
              jjrenovations.ca
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default TermsandConditions;
