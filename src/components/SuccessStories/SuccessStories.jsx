import React from "react";
import { storiesData } from "./storiesData";
import StoryCard from "./StoryCard";
import SparkleIcon from "../../assets/sparkle.png"; 

const SuccessStories = () => {
  return (
    <section className="px-6 md:px-16 lg:px-32 py-16 bg-gray-50">
      <div className="mb-10">
         <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold font-inter tracking-wide rounded-full bg-gray-100 text-gray-700">
                   <img src={SparkleIcon} alt="Project" className="h-4 w-4" />
                   Project
                 </span>
        <h2 className="text-3xl md:text-4xl font-bold font-oswald mt-2 text-gray-800">
          Selected Success Stories
        </h2>
        <p className="mt-3 text-gray-600 font-medium max-w-2xl">
          Our collaborative approach ensures that we truly understand our
          clients unique requirements and challenges.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {storiesData.map((story) => (
          <StoryCard key={story.id} {...story} />
        ))}
      </div>
    </section>
  );
};

export default SuccessStories;
