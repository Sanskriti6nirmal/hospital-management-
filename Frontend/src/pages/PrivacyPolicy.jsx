import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-primary mb-6 text-center">
        Privacy Policy
      </h1>
      <p className="mb-4 text-lg text-gray-700">
        At Health Nest, we are committed to protecting your privacy and ensuring
        the security of your personal information.
      </p>
      <p className="mb-6 text-lg text-gray-700">
        This Privacy Policy explains how we collect, use, disclose, and
        safeguard your information when you use our services.
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-primary mb-2">
          Information We Collect
        </h2>
        <p className="text-gray-700">
          We may collect personal information that you provide to us such as
          your name, email address, phone number, and any other information you
          voluntarily submit.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-primary mb-2">
          How We Use Your Information
        </h2>
        <p className="text-gray-700">
          We use the information we collect to operate, maintain, and improve
          our services, communicate with you, and ensure your experience is safe
          and secure.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-primary mb-2">
          Data Security
        </h2>
        <p className="text-gray-700">
          We implement appropriate security measures to protect your personal
          data from unauthorized access, disclosure, or misuse.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-2">Contact Us</h2>
        <p className="text-gray-700">
          If you have any questions about this Privacy Policy, please contact us
          at{" "}
          <a
            href="mailto:support@healthnest.com"
            className="text-accent hover:underline"
          >
            support@healthnest.com
          </a>
          .
        </p>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
