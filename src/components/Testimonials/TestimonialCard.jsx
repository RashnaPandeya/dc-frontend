import React from "react";
import { Quote } from "lucide-react";

const TestimonialCard = ({ text, name, title, image }) => {
  return (
    <div className=" bg-gray-900/70 text-gray-200 rounded-2xl p-12 w-full flex flex-col justify-between shadow-md hover:shadow-lg transition-all duration-300 border border-white/20">
      <p className="text-gray-300 text-sm leading-relaxed mb-6">{text}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={image}
            alt={name}
            className="w-12 h-12 rounded-full object-cover border border-gray-700"
          />
          <div className="text-left">
            <h4 className="font-semibold text-white">{name}</h4>
            <p className="text-xs text-gray-400">{title}</p>
          </div>
        </div>
        <Quote className="w-8 h-8 text-sky-500 opacity-80" />
      </div>
    </div>
  );
};

export default TestimonialCard;
