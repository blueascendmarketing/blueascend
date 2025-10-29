import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Ready to Start Your Project?
        </h2>
        <p className="mt-4 text-xl text-gray-600">
          Let's talk about how we can help you achieve your goals. Get in touch with our team today.
        </p>
        <div className="mt-8 flex justify-center">
          <a
            href="mailto:contact@bluehorizon.com"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-black hover:bg-gray-800 transition-colors duration-300"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
