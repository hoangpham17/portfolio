import { Card, Tag, Tabs, Flex } from "antd";
import { FiChrome, FiPackage, FiGithub } from "react-icons/fi";
import targetGif from "../assets/target.gif";
import projectGif from "../assets/project-initiation.gif";
import SvgIcon from "../components/SvgIcon";
import pipExtension from "../assets/pip-extension.svg";

const Projects = () => {
  const npmPackages = [
    {
      title: "React Draggable Float Button",
      package: "react-draggable-float-btn",
      description:
        "A customizable, draggable floating button component for React. Perfect for action buttons, FABs, and quick access menus.",
      link: "https://www.npmjs.com/package/react-draggable-float-btn",
      tags: [],
      github: "https://github.com/hoangpham17/react-draggable-float-btn",
    },
    {
      title: "React Draggable Scroll To Top",
      package: "react-draggable-scroll-to-top",
      description:
        "Draggable scroll-to-top button for React apps. Smooth scrolling with customizable positioning and styling options.",
      link: "https://www.npmjs.com/package/react-draggable-scroll-to-top",
      tags: [],
      github: "https://github.com/hoangpham17/react-draggable-scroll-to-top",
    },
    {
      title: "React Countdown Minify",
      package: "react-countdown-minify",
      description:
        "Lightweight and customizable countdown timer component for React. Minimalist design with powerful features.",
      link: "https://www.npmjs.com/package/react-countdown-minify",
      tags: [],
      github: "https://github.com/hoangpham17/react-countdown-minify",
    },
  ];

  const chromeExtensions = [
    {
      icon: (
        <SvgIcon
          src={pipExtension}
          ariaLabel="icon"
          width={24}
          height={24}
          className="size-6 shrink-0"
        />
      ),
      title: "PiP - YouTube PiP",
      description:
        "Toggle Picture-in-Picture for YouTube videos — draggable window outside browser. Watch videos while you work!",
      link: "https://chromewebstore.google.com/detail/pip-youtube-pip/ljnofhoodaphceamkgaeghicfdioajdb",
      tags: ["JavaScript", "Chrome API"],
      users: "52 users",
      rating: "5.0★",
    },
  ];

  const renderProjectCard = (project, index) => (
    <div key={index} className="h-full">
      <Card
        hoverable
        className="h-full bg-white/60 backdrop-blur-sm border border-gray-200/50 hover:border-gray-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-3xl overflow-hidden"
        bodyStyle={{
          padding: "2rem",
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
        onClick={() => window.open(project.link, "_blank")}
      >
        <div className="flex flex-col h-full">
          {project.icon && (
            <div className="mb-4 flex items-center justify-center">
              {project.icon}
            </div>
          )}

          <h3 className="text-xl font-bold mb-3 text-gray-800">
            {project.title}
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            {project.description}
          </p>

          {/* NPM Badges */}
          {project.package && (
            <div className="mb-4 flex flex-wrap gap-2">
              <img
                src={`https://img.shields.io/npm/v/${project.package}`}
                alt="npm version"
                className="h-5 opacity-80"
              />
              <img
                src={`https://img.shields.io/npm/dm/${project.package}`}
                alt="npm downloads"
                className="h-5 opacity-80"
              />
              <img
                src={`https://img.shields.io/npm/l/${project.package}`}
                alt="license"
                className="h-5 opacity-80"
              />
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, tagIndex) => (
              <Tag
                key={tagIndex}
                className="px-3 py-1 rounded-full text-xs font-medium border-0 bg-gray-100 text-gray-700"
              >
                {tag}
              </Tag>
            ))}
            {project.rating && (
              <Tag className="px-3 py-1 rounded-full text-xs font-semibold border-0 bg-gradient-to-r from-yellow-400 to-orange-400 text-white">
                {project.rating}
              </Tag>
            )}
          </div>

          {/* Spacer to push GitHub link to bottom */}
          <div className="flex-grow"></div>

          {/* GitHub Link - Always at bottom */}
          {project.github && (
            <div className="pt-4 border-t border-gray-200 mt-auto">
              <div
                className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(project.github, "_blank");
                }}
              >
                <FiGithub size={16} />
                <span className="font-medium">View on GitHub</span>
                <span>→</span>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );

  const tabItems = [
    {
      key: "npm",
      label: (
        <span className="flex items-center gap-2 px-3">
          <FiPackage size={18} />
          <span className="font-medium">NPM Packages</span>
        </span>
      ),
      children: (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {npmPackages.map((project, index) =>
            renderProjectCard(project, index)
          )}
        </div>
      ),
    },
    {
      key: "extensions",
      label: (
        <span className="flex items-center gap-2 px-3">
          <FiChrome size={18} />
          <span className="font-medium">Chrome Extensions</span>
        </span>
      ),
      children: (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {chromeExtensions.map((project, index) =>
            renderProjectCard(project, index)
          )}
        </div>
      ),
    },
    {
      key: "more",
      label: (
        <span className="flex items-center gap-2 px-3">
          <img
            src={projectGif}
            alt="More Projects"
            className="w-10 h-10 object-cover rounded-full"
          />
          <span className="font-medium">More Projects</span>
        </span>
      ),
      children: (
        <div className="text-center py-16 px-4">
          <div className="mb-6">
            <img
              src={targetGif}
              alt="More Projects"
              className="w-28 h-28 object-cover rounded-full mx-auto"
            />
          </div>
          <h3 className="text-2xl font-bold mb-4 text-gray-800">
            Coming Soon!
          </h3>
          <p className="text-base text-gray-600 mb-8 max-w-md mx-auto">
            Mobile apps and more exciting projects are on the way. Stay tuned
            for updates!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://github.com/hoangpham17"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white border border-gray-300 text-gray-700 font-medium hover:border-gray-400 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto"
            >
              <Flex align="center" justify="center" gap={8}>
                <FiGithub size={20} />
                View GitHub
              </Flex>
            </a>
            <a
              href="https://www.npmjs.com/~huyhoang1217"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white border border-gray-300 text-gray-700 font-medium hover:border-gray-400 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto"
            >
              <Flex align="center" justify="center" gap={8}>
                <FiPackage size={20} />
                NPM Profile
              </Flex>
            </a>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="projects"
      className="fullpage-section bg-gradient-to-br from-white via-sky-50/30 to-cyan-50/30"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-gray-800">
            My Projects
          </h2>
          <p className="text-lg text-gray-600">
            Check out what I've been working on
          </p>
        </div>

        {/* Tabs */}
        <div className="projects-tabs">
          <Tabs defaultActiveKey="npm" items={tabItems} centered size="large" />
        </div>
      </div>

      <style jsx>{`
        .projects-tabs :global(.ant-tabs-nav) {
          margin-bottom: 0;
        }

        .projects-tabs :global(.ant-tabs-tab) {
          padding: 12px 20px;
          color: #6b7280;
          font-weight: 500;
        }

        .projects-tabs :global(.ant-tabs-tab:hover) {
          color: #3b82f6;
        }

        .projects-tabs :global(.ant-tabs-tab-active) {
          color: #3b82f6;
        }

        .projects-tabs :global(.ant-tabs-ink-bar) {
          background: linear-gradient(to right, #3b82f6, #06b6d4);
          height: 3px;
          border-radius: 3px;
        }

        .projects-tabs :global(.ant-tabs-nav::before) {
          border-bottom: 1px solid #e5e7eb;
        }
      `}</style>
    </section>
  );
};

export default Projects;
