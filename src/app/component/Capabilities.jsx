import {
  FiLayout,
  FiServer,
  FiDatabase,
  FiLayers,
  FiCloud,
  FiTool,
} from "react-icons/fi";

const Capabilities = () => {
  const skills = [
  {
    icon: <FiLayout />,
    title: "Frontend Development",
    tech: [ "HTML", "CSS", "JavaScript", "React.js", "Bootstrap"],
  },
  {
    icon: <FiServer />,
    title: "Backend Development",
    tech: ["Core PHP", "REST API"],
  },
  {
    icon: <FiDatabase />,
    title: "Database Management",
    tech: ["MySQL", "SQL Queries", "MongoDB"],
  },
  {
    icon: <FiLayers />,
    title: "CMS & Platforms",
    tech: ["WordPress", "WIX"],
  },
  {
    icon: <FiCloud />,
    title: "Development Tools",
    tech: ["Postman", "GitHub"],
  },
  {
    icon: <FiTool />,
    title: "Deployment",
    tech: ["Hostinger", "cPanel", "Application Maintenance"],
  },
];

  return (
    <section className="py-24 px-6 lg:px-16 bg-[#f6f9fc]">

  <div className="max-w-7xl mx-auto">

    {/* Badge */}
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
      <div className="w-2 h-2 rounded-full bg-blue-500"></div>

      <span className="text-xs tracking-[0.2em] uppercase text-slate-500">
        TECHNICAL EXPERTISE
      </span>
    </div>

    {/* Heading */}
    <h2 className="mt-8 font-serif text-[46px] lg:text-[70px] leading-[0.95] tracking-[-2px]">
      My technical toolkit for{" "}
      <span className="italic bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent">
        full stack development
      </span>
      .
    </h2>

              <div className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-transparent"></div>


    {/* Description */}
    <p className="mt-6 max-w-2xl font-Inter ui-sans-serif system-ui -apple-system Segoe UI Roboto sans-serif text-slate-600 text-lg leading-8">
      Hands-on experience with frontend, backend, databases, deployment, and business application development using modern web technologies.
    </p>

    {/* Cards */}
<div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-16">
  {skills.map((skill, index) => (
    <div
      key={index}
      className="
      group
      relative
      overflow-hidden
      rounded-3xl
      bg-white
      border
      border-slate-200
      p-8
      transition-all
      duration-500
      hover:-translate-y-2
      hover:border-blue-500
      hover:shadow-[0_20px_50px_rgba(37,99,235,0.15)]
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-blue-300 blur-[70px] rounded-full"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-center gap-4">
        <div
          className="
          h-14
          w-14
          rounded-2xl
          bg-gradient-to-br
          from-blue-500
          to-cyan-400
          flex
          items-center
          justify-center
          text-white
          text-2xl
          transition-all
          duration-500
          group-hover:rotate-6
          group-hover:scale-110
          "
        >
          {skill.icon}
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-800">
            {skill.title}
          </h3>

          <p className="text-sm text-slate-500">
            Modern Web Technologies
          </p>
        </div>
      </div>

      {/* Skills */}
      <div className="relative z-10 flex flex-wrap gap-2 mt-6">
        {skill.tech.map((item) => (
          <span
            key={item}
            className="
            px-3
            py-1.5
            rounded-full
            bg-slate-100
            text-slate-700
            text-xs
            font-medium
            transition-all
            duration-300
            hover:bg-blue-600
            hover:text-white
            "
          >
            {item}
          </span>
        ))}
      </div>

      {/* Bottom Progress */}
      <div className="mt-6 h-1 rounded-full bg-slate-100 overflow-hidden">
        <div className="h-full w-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-700 group-hover:w-full"></div>
      </div>
    </div>
  ))}
</div>

  </div>

</section>
    );
  };

export default Capabilities;