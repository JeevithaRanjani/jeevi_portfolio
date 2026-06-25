import { FaGithub } from "react-icons/fa";

const Sidebar = () => {
  return (
    <section className="relative overflow-hidden min-h-screen bg-[#f4f8fc]">

      {/* GRID */}
      <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,#dbe7f3_1px,transparent_1px),linear-gradient(to_bottom,#dbe7f3_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative z-10 max-w-[1450px] mx-auto px-6 lg:px-16 py-10">

        {/* TOP BADGE */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2 px-5 py-2 rounded-full border border-white/80 bg-white/70 backdrop-blur-xl shadow-md">

            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>

            <p className="text-sm text-gray-600 tracking-wide">
              Available for senior frontend & full-stack roles · 2026
            </p>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] items-center gap-10">

          {/* LEFT */}
          <div>

            {/* HEADING */}
            <h1 className="font-serif font-light text-[42px] sm:text-[58px] lg:text-[88px] leading-[0.9] tracking-[-4px] text-black">

              Crafting digital

              <br />

              <span className="italic text-[#0e4fae] font-normal">
                experiences
              </span>{" "}
              that

              <br />

              feel{" "}

              <span className="text-[#1f8fff]">
                effortless.
              </span>
            </h1>

            {/* INTRO */}
            <div className="flex items-center gap-4 mt-10">

              <div className="w-12 h-[1px] bg-gray-400"></div>

              <p className="text-[16px] text-gray-600">
                I'm{" "}

                <span className="font-semibold text-black">
                  Jeevitha
                </span>
                , a{" "}6
                <span className="text-[#1570ef] font-semibold">
                  Frontend Developer
                </span>
              </p>
            </div>

            {/* DESCRIPTION */}
            <p className="mt-10 max-w-[760px] font-Inter,ui-sans-serif,system-ui text-[17px] leading-[1.7] text-gray-600">
              Building modern, scalable, and high-performance
              digital experiences for ambitious startups and
              global teams — from interface to infrastructure.
            </p>

            {/* BUTTONS */}
<div className="flex flex-wrap items-center gap-5 mt-14"> 
  <button className="px-4 py-2 rounded-full bg-[#0f172a] font-Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif text-[12.5px] text-white text-lg font-medium shadow-lg hover:scale-105 duration-300">
     Hire me ↗ 
    </button> 
     
    <button className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-white shadow-md font-Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif text-[12.5px] text-lg text-gray-800 hover:scale-105 transition-all duration-300">
      View projects 
    </button> 
      
    <button className="px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif text-[12.5px] font-medium shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"> 
      Download Resume ↗ 
    </button> 
        </div>

            {/* SKILLS */}
<div className="mt-16 max-w-[650px] overflow-hidden">
  <div className="flex gap-4 animate-marquee w-max">
    {[
      "Tailwind",
      "Figma",
      "AWS",
      "Prisma",
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind",
      "Figma",
      "AWS",
      "Prisma",
      "React",
      "TypeScript",
      "Next.js",
    ].map((item, index) => (
      <div
        key={index}
        className="flex-shrink-0 px-5 py-2 rounded-full bg-white/90 border border-white shadow-sm backdrop-blur-xl font-Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif text-[13px] font-medium text-gray-700"
      >
        {item}
      </div>
    ))}
  </div>
</div>
          </div>

          {/* RIGHT IMAGE SIDE */}
<div className="relative flex justify-center lg:justify-end">

  {/* OVAL IMAGE */}
  <div className="w-[270px] h-[300px] lg:w-[470px] mb-14 lg:h-[510px] rounded-[50%] overflow-hidden bg-[#8dc4ff] shadow-[0_40px_100px_rgba(59,130,246,0.25)]">
    <img
      src="/profile.png"
      alt="profile"
      className="w-full h-full object-cover"
    />
  </div>

  {/* GITHUB CARD */}
<div className="absolute top-9 left-[-70px] z-10 float-slow bg-white/75 backdrop-blur-2xl rounded-[32px] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white/60 w-[200px]">

  <div className="flex items-center font-Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif gap-2 text-gray-700 text-[11px]">
    <FaGithub className="text-lg text-gray-700" />
    <span>GitHub</span>
  </div>

  <h3 className="text-2xl font-Instrument Serif, Cormorant Garamond, ui-serif, Georgia, serif mt-3 text-black">
    1.2k
  </h3>

  <p className="text-sm font-Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif text-gray-500 mt-2">
    contributions this year
  </p>

</div>

  {/* PROJECT CARD */}
<div className="absolute top-[38%] right-[-80px] z-30 float-medium bg-white/75 backdrop-blur-2xl rounded-[30px] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white/60 w-[270px]">

  <p className="text-sm font-Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif text-gray-500">
    Currently shipping
  </p>

  <h3 className="font-semibold text-xl mt-2">
    Atlas — AI Dashboard
  </h3>

  <div className="w-full h-2 rounded-full bg-slate-200 mt-4 overflow-hidden">
    <div className="h-full w-[75%] bg-blue-500 rounded-full"></div>
  </div>

</div>

  {/* RATING CARD */}
<div className="absolute bottom-8 left-[30px] z-30 float-fast bg-white/75 backdrop-blur-2xl rounded-[30px] px-5 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white/60 flex items-center gap-4">

  <div className="w-14 h-14 rounded-full bg-blue-500 flex items-center justify-center text-white text-xl">
    ★
  </div>

  <div>
    <h3 className="font-bold text-xl">
      5.0 rating
    </h3>

    <p className="text-sm text-gray-500">
      from 38 recruiters & clients
    </p>
  </div>

</div>

  {/* LEFT ICON */}
<div className="absolute bottom-36 left-[-20px] float-medium w-14 h-14 rounded-full bg-white/80 backdrop-blur-xl shadow-xl flex items-center justify-center text-yellow-500 text-2xl z-30">
  ⚡
</div>

<div className="absolute bottom-24 right-[-25px] float-slow w-16 h-16 rounded-2xl bg-white/80 backdrop-blur-xl shadow-xl flex items-center justify-center text-blue-600 text-xl z-30">
  {"</>"}
</div>

</div>
        </div>

{/* STATS SECTION */}
<div className="mt-20">
  <div className="bg-white/80 backdrop-blur-xl rounded-[36px] border border-white/80 shadow-[0_25px_80px_rgba(15,23,42,0.08)] px-6 py-7">

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

      {[
        {
          value: "2+",
          label: "Years as a developer",
        },
        {
          value: "10+",
          label: "Projects shipped",
        },
        {
          value: "5+",
          label: "ERP / CRM systems",
        },
        {
          value: "2",
          label: "Certifications earned",
        },
      ].map((item, index) => (
        <div
          key={index}
          className={`text-center ${
            index !== 3
              ? "lg:border-r border-slate-200"
              : ""
          }`}
        >
          <h2 className="font-serif text-[42px] font-light text-black leading-none">
            {item.value}
          </h2>

          <p className="mt-4 text-[12.5px] font-Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif text-gray-600">
            {item.label}
          </p>
        </div>
      ))}

    </div>

  </div>
</div>

      </div>
    </section>

  );
};

export default Sidebar;