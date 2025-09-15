import React from "react";

const ServiceCard = ({ title, description, icon}) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-12 flex flex-col justify-between hover:shadow-xl transition duration-300">
      <div>
        {icon && (
          <img
            src={icon}
            alt={`${title} icon`}
            className="h-8 w-8 mb-3 object-contain"
          />
        )}
        <h3 className="text-lg font-semibold text-gray-900 font-inter">{title}</h3>
        <p className="text-gray-600 font-medium text-sm mt-2 font-inter">{description}</p>
      </div>
      <a
        href="#"
        className="mt-4 text-gray-500 underline font-medium font-inter hover:underline"
      >
        Learn More
      </a>
    </div>
  );
};

export default ServiceCard;
