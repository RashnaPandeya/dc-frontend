import React from "react";

const services = [
  {
    id: "01",
    title: "Municipal Solutions",
    description:
      "Streamlined tools for planning, tracking, and reporting public-sector projects.",
    image: "mockup.png",
    span: "md:col-span-2",
    gradientBorder: true,
  },
  {
    id: "02",
    title: "Custom Development",
    description: "Web and mobile apps tailored to your exact requirements.",
    icon: "/icons/abracts icon 2.png",
    span: "md:col-span-1",
    gradientFill: true,
  },
  {
    id: "03",
    title: "Municipal Efficient Delivery Solutions",
    description:
      "Agile workflows, open communication, and cost-effective execution.",
    icon: "/icons/abracts icon 3.png",
    span: "md:col-span-1",
    gradientFill: true,
  },
  {
    id: "04",
    title: "Data Insights",
    description:
      "Converting your data into clear, actionable reports for faster decision-making.",
    dark: true,
    image: "wave-chart.png",
    span: "md:col-span-2",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-8 md:px-16 lg:px-32">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service, index) => {
          const baseClasses =
            "rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300";

          const variant =
            service.dark
              ? "bg-gray-900 text-white"
              : service.gradientFill
              ? "bg-gradient-to-b from-blue-200 via-blue-50 to-white text-gray-900 h-full"
              : "bg-white/60 backdrop-blur-xl";

          const card = (
            <div className={`${baseClasses} ${variant}`}>
              {service.image ? (
                <div className="flex flex-col md:flex-row items-top gap-4">
                  <div className="flex-1">
                    <p className="text-sm font-oswald text-gray-500 mb-1">
                      {service.id}
                    </p>
                    <h3 className="text-lg font-semibold font-inter mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm font-inter leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex-1 flex justify-center">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full max-w-[300px] object-contain"
                    />
                  </div>
                </div>
              ) : (
                <>
                  {service.icon && (
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="w-10 h-10 mb-4 object-contain"
                    />
                  )}
                  <p className="text-sm text-gray-500 font-oswald mb-1">
                    {service.id}
                  </p>
                  <h3 className="text-lg font-semibold font-inter mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm font-inter leading-relaxed">
                    {service.description}
                  </p>
                </>
              )}
            </div>
          );

          return service.gradientBorder ? (
            <div
              key={index}
              className={`${service.span} rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-[1px]`}
            >
              <div className="rounded-2xl bg-white h-full">{card}</div>
            </div>
          ) : (
            <div key={index} className={service.span}>
              {card}
            </div>
          );
        })}
      </div>
    </section>
  );
}
