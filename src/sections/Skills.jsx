const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      description: "Modern frameworks & libraries",
      skills: [
        "ReactJS",
        "React Hooks",
        "TypeScript",
        "JavaScript",
        "Redux",
        "Zustand",
        "React Query",
        "Next.js",
      ],
    },
    {
      title: "Styling & UI",
      description: "Design systems & frameworks",
      skills: [
        "TailwindCSS",
        "Ant Design",
        "Styled Components",
        "Bootstrap",
        "Sass",
        "LESS",
        "CSS3",
        "Responsive Design",
      ],
    },
    {
      title: "Tools & Workflow",
      description: "Development & productivity",
      skills: [
        "Git",
        "Webpack",
        "Vite",
        "StoryBook",
        "Figma",
        "Zeplin",
        "npm/yarn",
        "ESLint",
      ],
    },
    {
      title: "Other Tech",
      description: "Additional expertise",
      skills: ["Chrome extension", "NPM packages"],
    },
  ];

  return (
    <section
      id="skills"
      className="fullpage-section bg-gradient-to-br from-gray-50/50 via-white to-blue-50/30"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              Technical Skills
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-gray-800">
            Skills & Expertise
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A curated collection of technologies I work with
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50 hover:border-gray-300/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Category Header */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {category.title}
                </h3>
                <p className="text-sm text-gray-500">{category.description}</p>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 bg-gradient-to-br from-gray-50 to-gray-100/80 hover:from-blue-50 hover:to-purple-50 border border-gray-200/50 rounded-full text-sm font-medium text-gray-700 hover:text-gray-900 hover:border-gray-300/50 transition-all duration-300 hover:scale-105 hover:shadow-md cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
