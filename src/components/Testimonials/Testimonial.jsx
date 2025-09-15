import React, { useState, useEffect } from "react";
import testimonials from "./testimonialsData";
import TestimonialCard from "./TestimonialCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Testimonial = () => {
  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className=" relative bg-[#0A0F1C] text-white py-20 px-6 md:px-16 lg:px-32 text-left">
     
      <span className="bg-gray-700/40 text-sm px-3 py-1 rounded-full">
        ★ Testimonials
      </span>
      <h2 className="text-3xl md:text-4xl font-bold mt-4">
        What people say about us!
      </h2>
      <p className="text-gray-400 mt-3 max-w-2xl">
        Discover how Data Construct has empowered clients to achieve outstanding
        results and elevate their projects.
      </p>

      
      <div className="relative mt-12">
      
        {isMobile ? (
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="snap-center shrink-0 w-[85%] mx-auto">
                <TestimonialCard {...testimonial} />
              </div>
            ))}
          </div>
        ) : (
          <>
          
            <div className="flex gap-6 transition-transform duration-500 ease-in-out justify-center">
              {testimonials
                .slice(current, current + 3)
                .map((testimonial, idx) => (
                  <TestimonialCard key={idx} {...testimonial} />
                ))}
            </div>

            
            <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-[#0A0F1C] to-transparent pointer-events-none hidden md:block"></div>           
            <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-[#0A0F1C] to-transparent pointer-events-none hidden md:block"></div>
            <div className="flex justify-center gap-6 mt-10">
              <button
                onClick={prevSlide}
                className="p-3 rounded-full border border-gray-600 hover:bg-gray-700"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="p-3 rounded-full border border-gray-600 hover:bg-gray-700"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Testimonial;
