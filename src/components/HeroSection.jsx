import React from 'react';

const HeroSection = () => {
  return (
    <div className="bg-white text-white pt-30 pb-30 flex items-start justify-start px-6 md:px-16 lg:px-32">
      <div className="max-w-4xl w-full space-y-4">
        
        <div className="inline-flex items-center bg-green-100 text-green-950 text-sm font-medium rounded-full border border-green-200 px-4 py-2">
          <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
          Ready to Work
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-800 leading-tight">
          Where Software Meets <br />
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 text-transparent bg-clip-text">
            Smarter Solutions.
          </span>
        </h1>

        <p className="text-gray-600 font-inter text-base md:text-lg">
          Data Construct delivers software products and development services—from a municipal <br/> project management system to custom solutions across sectors—powered by data-driven <br/> insights for reliable, on-time, and scalable delivery.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-inter px-6 py-3 rounded-full text-sm font-semibold">
            Explore our Solutions
          </button>
          <button className="text-gray-600 hover:text-gray-800 font-inter px-6 py-3 rounded-full text-sm font-semibold border border-transparent ">
            Partner With Us
          </button>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;
