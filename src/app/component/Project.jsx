import ProjectSlider from "./ProjectSlider";
import {
  Plane,
  Landmark,
  Users,
  Globe,
  Building2,
  GraduationCap,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

const Project = () => {
  const projects = [
    {
      id: "01",
      category: "Flight Booking Platform",
       icon: Plane,
      title: "FlyAfford",
      images: ["/assests/fly1.png", "/assests/fly2.png", "/assests/fly3.png"],
      description:
        "Developed a real-time flight booking application with one-way, round-trip, and multi-city booking using REST APIs.",
      tags: ["PHP", "MySQL", "REST API", "JavaScript"],
    },
    {
      id: "02",
      category: "Financial CRM",
       icon: Users,
      title: "TTR Friends Group",
      images: ["/assests/ttr1.png", "/assests/ttr2.png", "/assests/ttr3.png"],
      description:
        "Finance and chit management application with role-based access, payment tracking and automated workflows.",
      tags: ["PHP", "Bootstrap", "MySQL"],
    },
    {
      id: "03",
      category: "HRM",
       icon: Building2,
      title: "HRM Software",
      images: [
        "/assests/hrm1.png",
        "/assests/hrm2.png",
        "/assests/hrm3.png",
        "/assests/hrm4.png",
      ],
      description:
        "HR management system including employee records, payroll, attendance and leave management.",
      tags: ["PHP", "MySQL", "Bootstrap"],
    },
    {
      id: "04",
      category: "Business Website",
       icon: Globe,
      title: "Puretone",
      images: [
        "/assests/puretone1.png",
        "/assests/puretone2.png",
        "/assests/puretone3.png",
        "/assests/puretone4.png",
      ],
      description:
        "Responsive corporate website with modern UI, SEO optimization and admin management.",
      tags: ["WordPress", "CSS", "PHP"],
    },
    {
      id: "05",
      category: "Company Website",
       icon: Landmark,
      title: "Blackstone Infomatics",
      images: [
        "/assests/stone1.png",
        "/assests/stone2.png",
        "/assests/stone3.png",
        "/assests/stone4.png",
      ],
      description:
        "Company profile website showcasing services, portfolio and digital business solutions.",
      tags: ["React", "Tailwind", "PHP"],
    },
    {
      id: "06",
      category: "Education Platform",
       icon: GraduationCap,
      title: "Al Furqan Academy",
      images: [
        "/assests/alfurqan1.png",
        "/assests/alfurqan2.png",
        "/assests/alfurqan3.png",
      ],
      description:
        "Educational platform for student management, course details and online communication.",
      tags: ["PHP", "MySQL", "Bootstrap"],
    },
      {
      id: "07",
      category: "Security Solutions / E-Commerce Website",
       icon: ShieldCheck,
      title: "Ultra Tech Security Solutions",
      images: [
        "/assests/ultra1.png",
        "/assests/ultra2.png",
        "/assests/ultra3.png",
      ],
      description:
    "A security solutions website featuring product catalogues, detailed specifications, product comparisons, wishlists, and customer enquiry management for security equipment.",
      tags: ["WordPress", "WooCommerce", "Responsive Design"],
    },
  {
  id: "08",
  category: "Event Management Website",
  icon: CalendarDays,
  title: "Vizhi Events",
  images: [
    "/assests/vizhievents1.png",
    "/assests/vizhievents2.png",
    "/assests/vizhievents3.png",
  ],
  description:
    "A premium event management platform showcasing wedding planning, birthday celebrations, corporate events, catering, decorations, photography, event galleries, and customized packages with customer enquiry options.",
  tags: ["PHP", "MySQL", "Bootstrap"],
},
  ];

  return (
    <section id="projects" className="scroll-mt-24 relative bg-[#f5f9ff] pt-16 pb-24 py-24 px-6 lg:px-16">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-300/20 blur-[180px]" />
        <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-300/20 blur-[180px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {" "}
        {/* Heading */}
        <div className="mb-1">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/70 backdrop-blur-xl border border-white shadow-lg">
            {" "}
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-xs tracking-[0.2em] text-slate-500 uppercase">
              Featured Projects
            </span>
          </div>

          <h2 className="mt-8 font-serif text-[46px] lg:text-[70px] leading-[0.95] tracking-[-2px]">
            Projects that bring{" "}
            <span className="italic bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent">
              ideas to life.
            </span>
          </h2>

          <div className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-transparent"></div>
        </div>
        {/* Stack */}
        <div className="space-y-0">
          {projects.map((project, index) => {
            return (
              <div
                key={project.id}
                className="sticky top-10 flex items-center justify-center"
                style={{
                  height: "100vh",
                  zIndex: index + 1,
                }}
              >
                {/* CARD */}

                <div
                  className="
group
relative
w-full
max-w-6xl
rounded-[42px]
border
border-white/60
bg-white/80
backdrop-blur-2xl
shadow-[0_50px_120px_rgba(15,23,42,.12)]
overflow-hidden
transition-all
duration-700
hover:-translate-y-2
hover:shadow-[0_70px_150px_rgba(37,99,235,.18)]
"
                >
                  {/* Glow */}

                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-blue-400/15 blur-[120px]" />

                    <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-300/15 blur-[120px]" />
                  </div>

                  <div className="relative z-10 grid lg:grid-cols-2 gap-16 p-14 items-center">
                    {/* LEFT */}

<div className="flex flex-col justify-center h-full">

  {/* Category Badge */}

  <div className="flex items-center gap-3">

    <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">

  <project.icon
    size={16}
    className="text-blue-600"
  />

  <span className="text-[12px] font-medium tracking-[0.1em] text-blue-700">
    {project.category}
  </span>

</div>

  </div>

  {/* Title */}

  <h2
    className="
    mt-8
    text-3xl
    lg:text-4xl
    font-black
    font-serif
    leading-tight
    tracking-tight
    text-slate-900
    "
  >
    {project.title}
  </h2>

  {/* Accent Line */}

  <div className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"></div>

  {/* Description */}

  <p
    className="
    mt-8
    max-w-xl
    text-[16px]
    font-Inter,ui-sans-serif,system-ui
    leading-8
    text-slate-600
    text-justify
    "
  >
    {project.description}
  </p>

  {/* Technology */}

  <div className="mt-10">

    <h5 className="mb-4 font-semibold font-serif,leading-tight, tracking-tight,text-slate-800">
      Technologies Used
    </h5>

    <div className="flex flex-wrap gap-3">

      {project.tags.map((tag) => (

        <span
          key={tag}
          className="
          rounded-full
          border
          border-slate-200
          bg-white
          px-5
          py-2.5
          text-sm
          font-medium
          shadow-sm
          transition-all
          duration-300
          hover:-translate-y-1
          hover:bg-blue-600
          hover:border-blue-600
          hover:text-white
          "
        >
          {tag}
        </span>

      ))}

    </div>

  </div>

</div>

                    {/* RIGHT */}

                    <div>
                      <div
                        className="
rounded-[36px]
bg-gradient-to-br
from-slate-900
via-slate-800
to-slate-900
p-5
shadow-[0_40px_80px_rgba(0,0,0,.35)]
transition-all
duration-500
group-hover:scale-[1.02]
"
                      >
                        <ProjectSlider
                          images={project.images}
                          title={project.title}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Project;
