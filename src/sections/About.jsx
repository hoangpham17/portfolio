import { FiCode, FiTrendingUp, FiHeart } from "react-icons/fi";

const About = () => {
  const highlights = [
    {
      icon: <FiCode className="text-blue-500" size={28} />,
      number: "6+",
      label: "Years Experience",
    },
    {
      icon: <FiTrendingUp className="text-cyan-500" size={28} />,
      number: "Multiple",
      label: "Major Projects",
    },
    {
      icon: <FiHeart className="text-sky-500" size={28} />,
      number: "High",
      label: "Quality Standards",
    },
  ];

  return (
    <section
      id="about"
      className="fullpage-section bg-gradient-to-br from-white via-sky-50 to-cyan-50"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <div>
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="text-gradient">About Me</span>
            </h2>
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                <span className="font-semibold text-blue-600">
                  Frontend Developer
                </span>{" "}
                with over 6 years of experience crafting responsive and
                user-centric web applications. Proficient in{" "}
                <span className="font-semibold">ReactJS</span> and modern
                JavaScript frameworks.
              </p>
              <p>
                Quick learner with a strong ability to grasp new technologies.
                High sense of ownership and responsibility in every task. Strong
                attention to detail in UI/UX implementation.
              </p>
              <p>
                Committed to delivering high-quality code and enhancing user
                experiences. Eager to embrace new technologies and improve
                programming skills in a dynamic environment.
              </p>
            </div>
          </div>

          {/* Right Side - Stats */}
          <div className="space-y-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="card-modern p-8 flex items-center gap-6 group"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-100 to-cyan-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <div className="text-4xl font-black text-gradient mb-1">
                    {item.number}
                  </div>
                  <div className="text-gray-600 font-medium">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
