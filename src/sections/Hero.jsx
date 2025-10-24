import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";
import avatar from "../assets/avt.jpg";

const Hero = () => {
  const scrollToNext = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="fullpage-section relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-cyan-50"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-sky-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Avatar/Icon */}
        <div className="mb-8 flex justify-center">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-5xl font-bold shadow-2xl">
            <img
              src={avatar}
              alt="Pham Huy Hoang"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        {/* Name */}
        <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tight">
          <span className="text-gradient">Pham Huy Hoang</span>
        </h1>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          Senior Frontend Developer
        </h2>

        {/* Short Bio */}
        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
          6+ years crafting exceptional web experiences with{" "}
          <span className="font-semibold text-blue-600">React</span> &{" "}
          <span className="font-semibold text-cyan-600">TypeScript</span>
        </p>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-6 mb-16">
          <a
            href="https://github.com/hoangpham17"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-700 hover:text-white hover:bg-gray-900 transition-all duration-300 hover:scale-110"
          >
            <FiGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/hoang-pham-031426143/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-700 hover:text-white hover:bg-blue-600 transition-all duration-300 hover:scale-110"
          >
            <FiLinkedin size={24} />
          </a>
          <a
            href="mailto:huyhoang121795@gmail.com"
            className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-700 hover:text-white hover:bg-red-500 transition-all duration-300 hover:scale-110"
          >
            <FiMail size={24} />
          </a>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToNext}
          className="animate-bounce text-gray-500 hover:text-blue-600 transition-colors"
        >
          <FiArrowDown size={32} />
        </button>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default Hero;
