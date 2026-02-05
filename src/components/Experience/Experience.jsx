import React from "react";
import { experiences } from "../../constants"; // Import your data

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-white h-full"></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className="flex flex-col items-center mb-16 w-full"
          >
            {/* Timeline Circle */}
            <div className="hidden sm:flex absolute left-8 md:big-screen-left transform bg-gray-400 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full justify-center items-center z-10">
              <img
                src={experience.img}
                alt={experience.company}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* Content Section - Centered and Wider */}
            <div
              className="w-full md:w-[80%] p-4 sm:p-8 rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transform transition-transform duration-300 hover:scale-105"
            >
              {/* Flex container for text */}
              <div className="flex items-center space-x-6">
                {/* Removed duplicate inner image as requested */}

                {/* Role, Company Name, and Date */}
                <div className="flex flex-col justify-between w-full">
                  <div className="flex justify-between flex-col md:flex-row">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-white">
                        {experience.role}
                      </h3>
                      <h4 className="text-md sm:text-lg text-gray-300 font-bold">
                        {experience.company}
                      </h4>
                    </div>
                    <p className="text-sm text-[#8245ec] font-bold mt-2 md:mt-0">{experience.date}</p>
                  </div>

                </div>
              </div>

              <p className="mt-4 text-gray-400 text-justify leading-relaxed">{experience.desc}</p>
              <div className="mt-4">
                <h5 className="font-medium text-white mb-2">Skills:</h5>
                <ul className="flex flex-wrap mt-2 gap-2">
                  {experience.skills.map((skill, index) => (
                    <li
                      key={index}
                      className="bg-[#1a1128] text-[#8245ec] px-4 py-1 text-xs sm:text-sm rounded-full border border-[#8245ec]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
