import ProjectSlider from "./ProjectSlider";

const Project = () => {
  const projects = [
    {
      id: "01 / 04",
      category: "Flight Booking System",
      title: "FlyAfford",
      images: ["/assests/fly1.png", "/assests/fly2.png", "/assests/fly3.png"],
      description:
        "A real-time flight booking platform with dynamic search across one-way, round-trip and multi-city routes.",
      tags: ["PHP", "MySQL", "JavaScript", "REST API"],
      gradient: "from-[#5c9bca] via-[#1E88E5] to-[#f3faff]",
    },
    {
      id: "02 / 04",
      category: "Financial CRM",
      title: "TTR Friends Group",
      images: [
        "/assests/ttr1.png",
        "/assests/ttr2.png",
        "/assests/ttr3.png",
      ],
      description:
        "Financial management system with role-based access, customer notifications and ledger workflows.",
      tags: ["PHP", "MySQL", "Bootstrap"],
      gradient: "from-teal-300 to-blue-400",
    },
        {
      id: "03 / 04",
      category: "HRM System",
      title: "HRM Software",
      images: [
        "/assests/hrm1.png",
        "/assests/hrm2.png",
        "/assests/hrm3.png",
        "/assests/hrm4.png",

      ],
      description:
        "Financial management system with role-based access, customer notifications and ledger workflows.",
      tags: ["PHP", "MySQL", "Bootstrap"],
      gradient: "from-teal-300 to-blue-400",
    },
        {
      id: "02 / 04",
      category: "Puretone",
      title: "Puretone",
      images: [
        "/assests/puretone1.png",
        "/assests/puretone2.png",
        "/assests/puretone3.png",
        "/assests/puretone4.png",

      ],
      description:
        "Financial management system with role-based access, customer notifications and ledger workflows.",
      tags: ["PHP", "MySQL", "Bootstrap"],
      gradient: "from-teal-300 to-blue-400",
    },
            {
      id: "02 / 04",
      category: "Blackstone Infomatics",
      title: "Blackstone Infomatics",
      images: [
        "/assests/stone1.png",
        "/assests/stone2.png",
        "/assests/stone3.png",
        "/assests/stone4.png",

      ],
      description:
        "Financial management system with role-based access, customer notifications and ledger workflows.",
      tags: ["PHP", "MySQL", "Bootstrap"],
      gradient: "from-teal-300 to-blue-400",
    },
                {
      id: "02 / 04",
      category: "Alfurqan Academy",
      title: "Alfurqan Academy",
      images: [
        "/assests/alfurqan1.png",
        "/assests/alfurqan2.png",
        "/assests/alfurqan3.png",

      ],
      description:
        "Financial management system with role-based access, customer notifications and ledger workflows.",
      tags: ["PHP", "MySQL", "Bootstrap"],
      gradient: "from-teal-300 to-blue-400",
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-16 bg-[#f6f9fc]">
      <div className="max-w-7xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Selected Work
          </span>
        </div>

        {/* Heading */}
        <div className="flex justify-between items-end mt-8 mb-16">
          <h2 className="font-serif text-[46px] lg:text-[72px] leading-none">
            Case studies, not{" "}
            <span className="italic text-blue-500">screenshots</span>.
          </h2>

          <button className="text-slate-600 hover:text-blue-500 transition">
            All Projects ↗
          </button>
        </div>

        {/* Projects */}
        <div className="space-y-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden bg-white
                         rounded-[30px] p-8 border border-slate-200
                         shadow-lg transition-all duration-500 hover:-translate-y-3
                         hover:border-blue-200 hover:shadow-[0_30px_80px_rgba(59,130,246,0.15)]"
            >
              <div
                className={`grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Preview */}
                <div className="bg-slate-900 p-4 rounded-[30px] shadow-2xl">
                  <div className="bg-black rounded-[18px] p-3">
                    <ProjectSlider
                      images={project.images}
                      title={project.title}
                    />
                  </div>

                  <div className="h-4 bg-slate-700 rounded-b-xl"></div>
                </div>

                {/* Content */}
                <div>
                  <div className="flex justify-between mb-4">
                    <span className="text-sm text-slate-500">
                      {project.category}
                    </span>

                    <span className="text-sm text-slate-500">{project.id}</span>
                  </div>

                  <h3 className="font-serif text-5xl mb-5">{project.title}</h3>

                  <p className="text-slate-600 leading-8 max-w-lg">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-slate-100 text-slate-600
                                   text-sm transition-all duration-300 hover:bg-blue-500
                                   hover:text-white hover:scale-105"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 mt-12">
                    <button
                      className="px-6 py-3 rounded-full bg-slate-900 text-white
                                 transition-all duration-300 hover:bg-blue-600
                                 hover:scale-105 hover:shadow-lg"
                    >
                      Live Preview ↗
                    </button>

                    <button className="px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 transition">
                      Source
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
