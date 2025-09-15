import React from "react";


const GetConnected = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 lg:px-32 py-8 bg-gray-50 text-gray-800">
      
      
      <div className="max-w-lg text-center md:text-left space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold">
          Lets Get Connected
        </h2>
        <p className="text-gray-500 font-inter">
          Our collaborative approach ensures that we truly <br/> understand our
          clients unique requirements and <br/> challenges.
        </p>
        <button className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-medium px-8 py-3 rounded-full border-4  border-blue-100">
          Get Connected
          <span className="text-xl">
           <img 
          src="/icons/Vector.png" 
          alt="up arrow" 
          className="w-4 h-4"
        /> 
        </span> 
        </button>
      </div>

      
      <div className="mt-12 md:mt-0">
        <img 
          src="/SVG.png" 
          alt="Get Connected Illustration" 
          className="max-w-xl md:max-w-2xl w-full"
        />
      </div>
    </section>
  );
};

export default GetConnected;
