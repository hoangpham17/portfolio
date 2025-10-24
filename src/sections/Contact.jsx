import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiLinkedin,
  FiGithub,
} from "react-icons/fi";

const Contact = () => {
  const contactInfo = [
    {
      icon: <FiMail size={24} />,
      label: "Email",
      value: "huyhoang121795@gmail.com",
      link: "mailto:huyhoang121795@gmail.com",
    },
    {
      icon: <FiPhone size={24} />,
      label: "Phone",
      value: "+84 334 231 712",
      link: "tel:+84334231712",
    },
    {
      icon: <FiMapPin size={24} />,
      label: "Location",
      value: "Thủ Đức, TP. Hồ Chí Minh",
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: <FiLinkedin size={32} />,
      link: "https://www.linkedin.com/in/hoang-pham-031426143/",
      label: "LinkedIn",
      color: "hover:bg-blue-600",
      description: "Connect on LinkedIn",
    },
    {
      icon: <FiGithub size={32} />,
      link: "https://github.com/hoangpham17",
      label: "GitHub",
      color: "hover:bg-gray-900",
      description: "View my repositories",
    },
  ];

  return (
    <section
      id="contact"
      className="fullpage-section bg-gradient-to-br from-sky-50 via-cyan-50 to-white"
    >
      <div className="max-w-5xl mx-auto px-6 w-full">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-gradient">Let's Connect</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Feel free to reach out for collaborations or just a friendly chat
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="card-modern p-8 text-center hover:scale-105 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-100 to-cyan-100 flex items-center justify-center text-blue-600 mx-auto mb-4">
                {info.icon}
              </div>
              <p className="text-sm text-gray-500 font-medium mb-2">
                {info.label}
              </p>
              {info.link ? (
                <a
                  href={info.link}
                  className="text-gray-900 font-semibold hover:text-blue-600 transition-colors block"
                >
                  {info.value}
                </a>
              ) : (
                <p className="text-gray-900 font-semibold">{info.value}</p>
              )}
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
            Connect with me
          </h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`card-modern p-8 flex items-center gap-6 text-gray-700 hover:text-white ${social.color} transition-all duration-300 group`}
              >
                <div className="flex-shrink-0 text-gray-700 group-hover:text-white transition-colors">
                  {social.icon}
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-xl mb-1">{social.label}</h4>
                  <p className="text-sm opacity-80">{social.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-50/50 via-sky-50/50 to-cyan-50/50 rounded-3xl p-12 border border-gray-200/50 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Open for Opportunities
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            I'm currently open to new opportunities and collaborations. Whether
            you have a project in mind or just want to chat about web
            development, feel free to reach out!
          </p>
          <a
            href="mailto:huyhoang121795@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            <FiMail size={20} />
            Send me an email
          </a>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-500">
          <p>© 2025 Pham Huy Hoang. Built with React & TailwindCSS</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
