
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-black text-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-gray-300 font-semibold tracking-wider uppercase">About Us</h2>
          <p className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Driven by Passion & Performance
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-400 lg:mx-auto">
            Blue Horizon Marketing was founded on the principle of delivering exceptional results through innovative strategies. We partner with our clients to understand their unique goals and craft bespoke marketing solutions that drive growth and build lasting brand equity.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
