
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-48 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
          <span className="block">Elevate Your Brand's</span>
          <span className="block text-gray-800">Digital Presence.</span>
        </h1>
        <p className="mt-6 max-w-lg mx-auto text-lg md:text-xl text-gray-600">
          We are a results-driven marketing agency dedicated to helping your business thrive in the digital landscape.
        </p>
        <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
          <div className="space-y-4 sm:space-y-0 sm:mx-auto sm:inline-grid sm:grid-cols-1 sm:gap-5">
            <a
              href="mailto:quote@bluehorizon.com"
              className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-black hover:bg-gray-800 md:py-4 md:text-lg md:px-10 transition-transform transform hover:scale-105 duration-300"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
