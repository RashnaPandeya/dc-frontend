import React from "react";
import FeatureCard from "./FeatureCard";
import { features } from "./featuresData";
import SparkleIcon from "../../assets/sparkle.png"; 

const ServiceFeatures = () => {
  return (
    <section className="px-6 md:px-16 lg:px-32 py-12 bg-gray-50">
      <div className="text-left mb-12">
        <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold font-inter rounded-full bg-gray-100 text-gray-700">
          <img src={SparkleIcon} alt="Our Services" className="h-4 w-4" />
          Our Services
        </span>

        <h2 className="text-2xl md:text-3xl lg:text-4xl font-oswald font-bold mt-4 text-gray-900">
          Want to save time and money by <br/> working with a Square space expert?
        </h2>

        <p className="mt-3 text-gray-500 font-inter font-medium text-sm md:text-base max-w-2xl">
          Our services can be purchased individually or bundled together for a<br/>
          comprehensive solution. This flexibility allows you to get exactly<br/>
          what you need, without paying for features you don’t.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {features.slice(0, 2).map((f) => (
          <FeatureCard key={f.id} title={f.title} description={f.description} icon={f.icon} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.slice(2, 5).map((f) => (
          <FeatureCard key={f.id} title={f.title} description={f.description} icon={f.icon} />
        ))}
      </div>
    </section>
  );
};

export default ServiceFeatures;
