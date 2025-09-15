import React from "react";

const partners = [
  {
    logo: "/icons/download 1.png", 
    name:(
      <>
        Lalitpur <br /> Metropolitan City
      </>
    ),
  },
  {
    logo: "/icons/download 1.png",
    name: (
      <>
        Land Issue <br />  Resolving Commission
      </>
    ),
  },
  {
    logo: "/icons/download 1.png",
    name: (
      <>
        Mechinagar <br /> Municipality
      </>
    ),
  },
  {
    logo: "/icons/download 1.png",
    name: (
      <>
        Open Source Health <br /> & Public Network
      </>
    ),
  },
  {
    logo: "/icons/download 2.png",
    name: (
      <>
        Nepal College of <br /> Information Technology
      </>
    ),
  },
];

const Partners = () => {
  return (
    <section className=" py-10 bg-gray-50">
      <div className=" mx-auto px-6 md:px-16 lg:px-32">
        <div className=" flex justify-left items-center gap-12">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center gap-3 hover:scale-105 transition-transform"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-12 w-12 object-contain"
              />
              <span className="font-semibold font-inter text-sm sm:text-base text-gray-500 text-center md:text-left">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
