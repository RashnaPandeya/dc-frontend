import React from "react";

const StoryCard = ({ image, title, description, tags, clients }) => {
  return (
   
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 py-4 px-4 overflow-hidden hover:shadow-md transition">
        
    <div className="bg-gray-100 border border-gray-100 rounded-2xl">  
      <img src={image} alt={title} className="w-full object-cover" />
    </div>

      <div className="p-5">
        <div className="flex gap-4 mb-4 ">
          {clients.map((client, idx) => (
            <span
              key={idx}
              className="flex items-center gap-2 bg-blue-50 font-bold font-inter text-gray-600 text-xs px-4 py-2  border border-blue-100 rounded-md"
            >
               <img
                src={client.logo}
                alt={client.name}
                className="w-5 h-5"
              />
              {client.name}
            </span>
          ))}
        </div>

        <h3 className="font-semibold font-inter text-gray-700 text-lg mb-2">{title}</h3>
        <p className="text-gray-600 text-sm font-inter leading-relaxed">{description}</p>

        <div className="flex gap-2 mt-4 flex-wrap">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="bg-gray-50 font-inter font-semibold text-gray-600 border border-gray-100 text-xs px-4 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoryCard;
