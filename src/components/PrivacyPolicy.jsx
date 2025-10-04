import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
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
          <h2>Privacy Policy</h2>
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>Privacy Policy</li>
          </ol>
        </div>
      </div>

      <div className="container my-5">
        <h3>Effective Date: 5 Feb 2025</h3>
        <h3>J&J Renovations Inc.</h3>
        <p>
          J&J Renovations Inc. ("we," "our," or "us") is committed to protecting
          your privacy. This Privacy Policy outlines how we collect, use,
          disclose, and protect your personal information when you visit our
          website (jjrenovations.ca) and engage with our services
        </p>

        <div className="mt-4">
          <h4>1. Information We Collect</h4>
          <p>We may collect the following types of information:</p>
          <ul>
            <li>
              <strong>Personal Information:</strong> When you contact us through
              our website, email, or phone, we may collect your name, email
              address, phone number, and mailing address to facilitate
              communication and service delivery.
            </li>
            <li>
              <strong>Project Information:</strong>We gather details about your
              renovation or construction project, including design preferences,
              materials, budget, and timelines, to provide tailored
              recommendations and proposals.
            </li>
            <li>
              <strong>Payment Information:</strong> If you purchase our
              services, we may collect billing details and payment methods to
              process transactions securely. Payment information is encrypted
              and handled through trusted third-party payment processors.
            </li>
            <li>
              <strong>Technical Information:</strong> When you visit our
              website, we automatically collect certain technical details such
              as IP address, browser type, operating system, and website usage
              data through cookies and analytics tools. This information helps
              us improve user experience and website functionality.
            </li>
          </ul>
        </div>

        <div className="mt-4">
          <h4>2. How We Use Your Information</h4>
          <ul>
            <li>
              <strong>Service Provision </strong>: To provide renovation and
              construction services tailored to your needs.
            </li>
            <li>
              <strong>Customer Support</strong>: To respond to inquiries,
              schedule consultations, and provide after-service support.
            </li>
            <li>
              <strong>Payment Processing </strong>: To securely handle
              transactions and send invoices.
            </li>
            <li>
              <strong>Marketing and Promotions</strong>: To send newsletters,
              special offers, and service updates if you have opted in for
              communications.
            </li>
            <li>
              <strong>Website Improvement</strong>: To analyze website usage and
              improve content, functionality, and navigation.
            </li>
            <li>
              <strong>Legal Compliance</strong>: To fulfill legal obligations,
              prevent fraud, and enforce our policies.
            </li>
          </ul>
        </div>

        <div className="mt-4">
          <h4>3. Sharing Your Information</h4>
          <p>
            We do not sell or rent your personal information. However, we may
            share information with:
          </p>
          <ul>
            <li>
              <strong>Service Providers:</strong> Trusted third-party
              contractors, suppliers, and business partners who assist in
              project execution and service fulfillment.
            </li>
            <li>
              <strong>Legal Authorities:</strong> When required by law, court
              order, or to protect our legal rights and safety.
            </li>
            <li>
              <strong>Business Transfers:</strong> If our company undergoes a
              merger, acquisition, or asset sale, your information may be
              transferred as part of the transaction.
            </li>
          </ul>
        </div>

        <div className="mt-4">
          <h4>4. Data Security</h4>
          <p>
            We implement industry-standard security measures to safeguard your
            personal information against unauthorized access, alteration, or
            disclosure. These measures include.
          </p>

          <ul>
            <li>Encryption of sensitive data, such as payment details.</li>
            <li>Secure servers with controlled access.</li>
            <li>Regular security audits and updates to mitigate risks.</li>
          </ul>

          <p>
            While we take appropriate steps to protect your data, no method of
            electronic storage or transmission over the internet is 100% secure.
            Therefore, we cannot guarantee absolute security.
          </p>
        </div>

        <div className="mt-4">
          <h4>5. Cookies and Tracking Technologies</h4>
          <p>
            Our website may use cookies, web beacons, and similar tracking
            technologies to enhance your browsing experience. These tools help
            us:
          </p>

          <ul>
            <li>Recognize repeat visitors and save user preferences.</li>
            <li>Analyze website traffic and performance.</li>
            <li>Serve relevant advertisements based on browsing behavior.</li>
          </ul>

          <p>
            You can choose to disable cookies through your browser settings,
            though doing so may affect the functionality of our website.
          </p>
        </div>

        <div className="mt-4">
          <h4>6. Your Rights and Choices</h4>
          <p>
            You have the following rights regarding your personal information:
          </p>
          <ul>
            <li>
              <strong>Access and Correction:</strong> You may request a copy of
              the personal data we hold about you and request corrections if
              needed.
            </li>
            <li>
              <strong>Opt-Out of Marketing:</strong> You can opt out of
              receiving promotional emails by following the unsubscribe link in
              our emails or contacting us directly.
            </li>
            <li>
              <strong>Data Deletion:</strong> You may request the deletion of
              your personal information, subject to our legal obligations to
              retain certain records.
            </li>
            <li>
              <strong>Restrict Processing:</strong> You may request to limit how
              we process your data under certain circumstances.
            </li>
          </ul>
        </div>

        <div className="mt-4">
          <h4>7. Third-Party Links</h4>
          <p>
            Our website may contain links to third-party websites, such as
            material suppliers and business partners. We are not responsible for
            their privacy practices and encourage you to review their privacy
            policies before providing any personal information.
          </p>
        </div>

        <div className="mt-4">
          <h4>8. Retention of Personal Information</h4>
          <p>
            We retain your personal information only for as long as necessary to
            fulfill the purposes outlined in this Privacy Policy. Factors
            influencing retention periods include:
          </p>
          <ul>
            <li>Legal and regulatory obligations.</li>
            <li>The duration of ongoing business relationships.</li>
            <li>
              The necessity of data for dispute resolution or enforcement of
              agreements.
            </li>
          </ul>
        </div>

        <div className="mt-4">
          <h4>9. Changes to This Privacy Policy</h4>
          <p>
            We may update this Privacy Policy periodically to reflect changes in
            our practices, legal requirements, or business operations. Any
            changes will be posted on this page with an updated effective date.
            We encourage you to review this policy regularly
          </p>
        </div>

        <div className="mt-5">
          <h5>Contact Us</h5>
          <p>
            If you have any questions, concerns, or requests regarding this
            Privacy Policy or your personal information, please contact us at:
          </p>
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

export default PrivacyPolicy;
