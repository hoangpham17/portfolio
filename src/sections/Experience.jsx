const Experience = () => {
  const experiences = [
    {
      company: "Tripota Company",
      position: "Frontend Developer",
      period: "Jan 2024 - Present",
      color: "blue",
      projects: [
        "TMC",
        "Minah Flight Booking Platform",
        "Tour Operations Portal",
      ],
      highlights: [
        "Analyze requirements and estimate to ensure tasks finish on time with high quality",
        "Build new features and reusable components using ReactJS, React Hooks, Zustand, React Query, Ant Design and TailwindCSS",
        "Implement function using ReactJS to create layout/UI for features",
        "Integrate APIs and work closely with BE to ensure endpoints update dynamic content",
        "Collaborate with Product Owner, Business Analyst and Designer to clarify requirements",
      ],
    },
    {
      company: "Tiki Company",
      position: "Frontend Developer",
      period: "Nov 2021 - Apr 2023",
      color: "purple",
      projects: [],
      highlights: [
        "Analyze requirements and estimation to ensure tasks finish on time with high quality",
        "Build new features and reusable component libraries using ReactJS, React Hooks and Redux",
        "Implement functions using ReactJS to create layout/UI for features",
        "Integrate APIs and work closely with backend team to ensure endpoints update dynamic content",
        "Collaborate with cross-functional teams in a large-scale environment (25 developers)",
        "Implement StoryBook for component documentation and testing",
      ],
    },
    {
      company: "Galaxy Play Company",
      position: "Frontend Developer",
      period: "Sep 2018 - Oct 2021",
      color: "pink",
      projects: [],
      highlights: [
        "Analyze requirements and estimation to ensure tasks finish on time with high quality",
        "Build new features using ReactJS, React Hooks and Redux",
        "Implement custom layouts and user interfaces for features",
        "Integrate APIs and work closely with backend team for dynamic content updates",
        "Collaborate with Product Owner, Business Analyst and Designer to deliver quality solutions",
      ],
    },
  ];

  const colorMap = {
    blue: "from-blue-500 to-cyan-500",
    purple: "from-cyan-500 to-sky-500",
    pink: "from-sky-500 to-blue-400",
  };

  return (
    <section
      id="experience"
      className="fullpage-section bg-gradient-to-br from-white via-sky-50 to-cyan-50"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-gray-600">
            6+ years building products at leading companies
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="card-modern p-8 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {exp.position}
                  </h3>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span
                      className={`px-4 py-1 rounded-full bg-gradient-to-r ${
                        colorMap[exp.color]
                      } text-white font-semibold text-sm`}
                    >
                      {exp.company}
                    </span>
                    <span className="text-gray-500 font-medium">
                      {exp.period}
                    </span>
                  </div>
                  {exp.projects.length > 0 && (
                    <div className="mt-3">
                      <span className="text-sm text-gray-600 font-semibold">
                        Projects:{" "}
                      </span>
                      <span className="text-sm text-gray-700">
                        {exp.projects.join(", ")}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  Key Responsibilities:
                </p>
                <ul className="space-y-2">
                  {exp.highlights.map((highlight, hIndex) => (
                    <li
                      key={hIndex}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <span
                        className={`mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r ${
                          colorMap[exp.color]
                        } flex-shrink-0`}
                      ></span>
                      <span className="text-sm">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mt-8 card-modern p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3">Education</h3>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="px-4 py-1 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold text-sm">
              Software Engineer
            </span>
            <span className="text-gray-700 font-medium">
              Industrial University of Ho Chi Minh City
            </span>
            <span className="text-gray-500">Oct 2013 - Dec 2017</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
