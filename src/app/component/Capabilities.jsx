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
    title: "Frontend",
    width: "92%",
    tech: ["JavaScript", "HTML", "CSS", "React.js", "Bootstrap"],
  },
  {
    icon: <FiServer />,
    title: "Backend",
    width: "88%",
    tech: ["Core PHP", "REST API"],
  },
  {
    icon: <FiDatabase />,
    title: "Database",
    width: "86%",
    tech: ["MySQL"],
  },
  {
    icon: <FiLayers />,
    title: "CMS & Platforms",
    width: "90%",
    tech: ["WordPress", "WIX"],
  },
  {
    icon: <FiCloud />,
    title: "API & Testing",
    width: "85%",
    tech: ["Postman", "Third-party APIs"],
  },
  {
    icon: <FiTool />,
    title: "Version & Tooling",
    width: "84%",
    tech: ["Git", "GitHub"],
  },
];

  return (
    <section className="py-24 px-6 lg:px-16 bg-[#f6f9fc]">

  <div className="max-w-7xl mx-auto">

    {/* Badge */}
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
      <div className="w-2 h-2 rounded-full bg-blue-500"></div>

      <span className="text-xs tracking-[0.2em] uppercase text-slate-500">
        Capabilities
      </span>
    </div>

    {/* Heading */}
    <h2 className="mt-8 font-serif text-[46px] lg:text-[70px] leading-[0.95] tracking-[-2px]">
      A modern stack, picked for{" "}
      <span className="italic text-blue-500">
        velocity
      </span>
      .
    </h2>

    {/* Description */}
    <p className="mt-6 max-w-2xl font-Inter ui-sans-serif system-ui -apple-system Segoe UI Roboto sans-serif text-slate-600 text-lg leading-8">
      The tools I use day-to-day to build ERP, CRM and CMS-based
      web products — chosen for reliability and speed of delivery.
    </p>

    {/* Cards */}
    <div className="grid md:grid-cols-3 xl:grid-cols-3 gap-8 mt-16">

      {skills.map((skill, index) => (
        <div
          key={index} className="group rounded-[32px] bg-white border border-slate-200
                                 p-6 shadow-lg transition-all duration-500 hover:-translate-y-3
                                 hover:shadow-[0_25px_60px_rgba(37,99,235,0.15)] hover:border-blue-200
"        >

          <div className="flex justify-between items-center">

<div className="
w-10 h-10
rounded-full
bg-blue-50
flex
items-center
justify-center
text-blue-600
text-xl
transition-all
duration-500
group-hover:bg-blue-500
group-hover:text-white
group-hover:scale-110
">              {skill.icon}
            </div>

          </div>

          <h3 className="mt-8 font-serif text-2xl">
            {skill.title}
          </h3>

          {/* Progress */}
          <div className="mt-5 h-2 rounded-full bg-slate-100 overflow-hidden">

            <div
  className="
  h-full
  bg-blue-500
  rounded-full
  transition-all
  duration-700
  group-hover:bg-gradient-to-r
  group-hover:from-blue-500
  group-hover:to-cyan-400
  "
              style={{ width: skill.width }}
            />

          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-6">

            {skill.tech.map((item) => (
              <span
                key={item}
className="
px-3
py-1
text-xs
rounded-full
bg-slate-100
text-slate-600
transition-all
duration-300
hover:bg-blue-500
hover:text-white
hover:scale-105
"              >
                {item}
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

export default Capabilities;