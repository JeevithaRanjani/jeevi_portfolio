import { FiCalendar } from "react-icons/fi";
import { FiBriefcase } from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi";

const About = () => {
  return (
    <section className="min-h-screen bg-[#f6f9fc] py-24 px-6 lg:px-16">

      <div className="max-w-7xl mx-auto">

        {/* ABOUT BADGE */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <span className="text-xs tracking-[0.2em] text-slate-500 uppercase">
            About
          </span>
        </div>

        {/* TITLE */}
        <h2 className="mt-8 font-serif text-[46px] lg:text-[70px] leading-[0.95] tracking-[-2px] text-slate-900">
          A developer who turns{" "}
          <span className="italic text-blue-500">
            business problems
          </span>
          <br />
          into clean code.
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-[1.7] font-Inter ui-sans-serif system-ui text-[13px] text-gray-600">
          I'm Jeevitha Ranjani, a Full Stack Developer with 2+ years
          of hands-on experience building ERP/CRM platforms,
          booking systems, and CMS-based websites.
        </p>

        {/* GRID */}
        <div className="grid lg:grid-cols-[0.9fr_1.3fr] gap-8 mt-16">

          {/* LEFT CARD */}
          <div className="rounded-[36px] bg-gradient-to-br from-white via-white to-blue-50 border border-white shadow-xl p-10">

            <div className="text-sm text-slate-500">
              📍 Coimbatore, Tamil Nadu · Open to remote
            </div>

            <h3 className="mt-8 font-serif text-[32px] leading-tight text-slate-900">
              "I like building software that quietly runs a business — ERPs, CRMs, booking flows — the systems people log into every morning"
            </h3>

            <div className="grid grid-cols-2 gap-10 mt-14">

              <div>
                <h4 className="font-serif text-4xl">2+</h4>
                <p className="text-slate-500 mt-2">
                  Years of experience
                </p>
              </div>

              <div>
                <h4 className="font-serif text-4xl">10+</h4>
                <p className="text-slate-500 mt-2">
                  Projects delivered
                </p>
              </div>

              <div>
                <h4 className="font-serif text-4xl">5+</h4>
                <p className="text-slate-500 mt-2">
                  ERP / CRM builds
                </p>
              </div>

              <div>
                <h4 className="font-serif text-4xl">2</h4>
                <p className="text-slate-500 mt-2">
                  Certifications
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-8">

                {/* JOURNEY */}
            <div className="rounded-[36px] bg-white border border-slate-200 shadow-xl p-10">

                {/* Heading */}
              <div className="flex items-center gap-2 mb-10">
                <FiCalendar className="text-slate-500 text-sm" />
                  <p className="text-xs  uppercase tracking-[0.2em] text-slate-600">
                    Journey
                  </p>
              </div>

              <div className="relative">

                  {/* Vertical Line */}
                <div className="absolute left-[8px] top-2 bottom-0 w-[2px] bg-blue-100"></div>

                  <div className="space-y-10">

                      {/* Item 1 */}
      <div className="relative pl-10">

        <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-blue-500 border-4 border-blue-100"></div>

        <div className="flex flex-wrap items-center gap-1">
          <h3 className="font-semibold font-serif text-lg text-slate-900">
            Web Developer
          </h3>

          <span className="text-slate-400">-</span>

          <span className="text-slate-600 text-[16px]">
            Blackstone Informatics
          </span>
        </div>

        <div className="flex gap-3 mt-3">
          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs">
            2024 — Present
          </span>

          <span className="text-xs mt-1 text-slate-500">
            Full-time
          </span>
        </div>

      </div>

      {/* Item 2 */}
      <div className="relative pl-10">

        <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-blue-500 border-4 border-blue-100"></div>

        <div className="flex flex-wrap items-center gap-1">
          <h3 className="font-semibold font-serif text-lg text-slate-900">
            Full Stack Development
          </h3>

          <span className="text-slate-400">-</span>

          <span className="text-slate-600 text-[15px]">
            PUMO Technovation
          </span>
        </div>

        <div className="flex gap-3 mt-3">
          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs">
            Nov 2023 — Jan 2024
          </span>

          <span className="text-xs mt-1 text-slate-500">
            Certification
          </span>
        </div>

      </div>

      {/* Item 3 */}
      <div className="relative pl-10">

        <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-blue-500 border-4 border-blue-100"></div>

        <div className="flex flex-wrap items-center gap-1">
          <h3 className="font-semibold font-serif text-lg text-slate-900">
            IoT Training
          </h3>

          <span className="text-slate-400">-</span>

          <span className="text-slate-600 text-[15px]">
            TechVolt Software Pvt Ltd
          </span>
        </div>

        <div className="flex gap-3 mt-3">
          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs">
            Jan 2023 — Mar 2023
          </span>

          <span className="text-xs text-slate-500 mt-1">
            Certification
          </span>
        </div>

      </div>

      {/* Item 4 */}
      <div className="relative pl-10">

        <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-blue-500 border-4 border-blue-100"></div>

        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-semibold text-lg text-slate-900">
            BSc Computer Science (75%)
          </h3>

          <span className="text-slate-400">·</span>

          <span className="text-slate-600">
            Sri Ramakrishna College
          </span>
        </div>

        <div className="flex gap-3 mt-3">
          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs">
            May 2020 — May 2023
          </span>

          <span className="text-xs text-slate-500">
            Education
          </span>
        </div>

      </div>

    </div>
  </div>
</div>

            {/* BOTTOM CARDS */}
            <div className="grid md:grid-cols-2 gap-6">

              <div className="rounded-[30px] bg-white border border-slate-200 shadow-lg p-8">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center mb-6">
  <FiBriefcase size={22} />
</div>

                <h3 className="font-serif text-2xl">
                  What I do best
                </h3>

                <p className="mt-4 text-[14px] font-Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif text-slate-600">
                  ERP & CRM development, REST APIs,
                  React applications, WordPress customization,
                  and responsive front-end systems.
                </p>
              </div>

              <div className="rounded-[30px] bg-white border border-slate-200 shadow-lg p-8">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center mb-6">
  <HiOutlineAcademicCap size={24} />
</div>

                <h3 className="font-serif text-2xl">
                  How I think
                </h3>

                <p className="mt-4 text-[14px] font-Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif text-slate-600">
                  Pragmatic and performance-focused.
                  I simplify workflows and build systems
                  that are easy for teams to maintain.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;