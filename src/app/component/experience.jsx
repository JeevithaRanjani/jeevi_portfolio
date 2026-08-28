import React, { useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
Briefcase,
GraduationCap,
Cpu
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    year: "2024 — PRESENT",
    role: "Full Stack Developer",
    company: "Blackstone Infomatics",
    icon: Briefcase,
    description:
      "Developed and maintained ERP, CRM, HRMS, Finance, and Flight Booking applications using PHP, React.js, and MySQL.",
  },
  {
    year: "2023 — 2024",
    role: "Full Stack Developer",
    company: "PUMO Technovation",
    icon: Briefcase,
    description:
      "Successfully completed Full Stack Web Development training with practical experience.",
  },
  {
    year: "2023",
    role: "IoT Training",
    company: "TechVolt Software Pvt. Ltd",
    icon: GraduationCap,
    description:
      "Completed industrial training focused on IoT fundamentals.",
  },
];

export default function Experience() {

useEffect(() => {
  // Initial state
  gsap.set(".timeline-card", {
    y: 120,
    opacity: 0,
  });

  gsap.set(".line", {
    scaleY: 0,
    transformOrigin: "top center",
  });

  // Timeline line animation
  gsap.to(".line", {
    scaleY: 1,
    ease: "none",
    scrollTrigger: {
      trigger: ".timeline",
      start: "top 70%",
      end: "bottom 80%",
      scrub: true,
    },
  });

  // Cards animation
  gsap.utils.toArray(".timeline-card").forEach((card) => {
    gsap.to(card, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });
  });

  return () => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };
}, []);


  return (
    <section
      className="relative overflow-hidden bg-[#f7f9fc] py-24 px-6"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-10 h-80 w-80 rounded-full bg-blue-300/20 blur-[120px]" />
      <div className="absolute bottom-20 right-10 h-80 w-80 rounded-full bg-indigo-300/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
            PROFESSIONAL JOURNEY
          </span>
        </div>

        <div className="flex justify-between items-end mt-8 mb-16">
          <h2 className="font-serif text-[46px] lg:text-[72px] leading-none">
          Building business applications,
           <span className="italic text-blue-500">
            {" "}
            one solution 
          </span>
          at a time.
        </h2>
        </div>

        <div className="timeline relative mt-24 min-h-[1400px]">
            {/* Full gray line */}
          <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 bg-slate-200" />

              {/* Background line */}
            <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 bg-slate-200" />

                {/* Animated line */}
              <div className="line absolute left-1/2 top-0 h-0 w-[3px] -translate-x-1/2 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-700" />

                  {/* Center Line */}
                <div className="absolute left-1/2 top-0 hidden h-full w-[3px] -translate-x-1/2 bg-slate-200 md:block" />

                  <div className="line absolute left-1/2 top-0 h-full w-[4px] -translate-x-1/2 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-700"/>

                    <div className="space-y-40 pb-40"> {experiences.map((exp, index) => {
                      const Icon = exp.icon;

                      return (
                      <div className={`timeline-card card-${index + 1} flex ${
                        index % 2 === 0
                        ? "justify-start"
                        : "justify-end"
                        }`}
                        >

                        <div className="relative w-full md:w-[45%]">
                           {/* Timeline Dot */}
                          <motion.div
                            animate={{
                            scale: [1, 1.25, 1],
                          }}
                          transition={{
                          repeat: Infinity,
                          duration: 2,
                          }}
                          className={`absolute top-10 hidden h-6 w-6 rounded-full border-4 border-white bg-blue-500 shadow-xl md:block ${
                          index % 2 === 0
                          ? "right-[-74px]"
                          : "left-[-74px]"
                          }`}
                          />

                            {/* Connector Line */}

                          <div className={`absolute top-12 hidden h-[2px] bg-blue-300 md:block ${
                            index % 2 === 0
                            ? "right-[-48px] w-12"
                            : "left-[-48px] w-12"
                            }`}
                          />

                               {/* Card */}
                            <motion.div
                            whileHover={{
                            y: -10,
                            scale: 1.02,
                            }}
                            className="
                            group
                            relative
                            overflow-hidden
                            rounded-[38px]
                            border
                            border-white/60
                            bg-white/70
                            backdrop-blur-2xl
                            p-10
                            shadow-[0_30px_80px_rgba(15,23,42,.10)]
                            transition-all
                            duration-700
                            hover:-translate-y-3
                            hover:shadow-[0_45px_120px_rgba(37,99,235,.18)]
                            "                            >

                              {/* Glow */}

                              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 opacity-0 transition-all duration-700 group-hover:opacity-100" />
<div
className="
absolute
right-8
top-4
text-[120px]
font-black
text-slate-100
pointer-events-none
"
>
0{index + 1}
</div>


<div className="
h-14
w-14
rounded-2xl
bg-blue-50
flex
items-center
justify-center
">

<Icon
size={24}
className="text-blue-600"
/>

</div>
                             

<p className="text-xs uppercase tracking-[0.25em] text-slate-500">
{exp.year}
</p>

<h3 className="text-3xl font-bold mt-2">
{exp.role}
</h3>

<div
className="
mt-5
inline-flex
items-center
rounded-full
bg-blue-50
px-4
py-2
text-sm
font-semibold
text-blue-700
"
>
{exp.company}
</div>

                                <p className="mt-6 leading-relaxed text-slate-600">
                                  {exp.description}
                                </p>

                                  {/* <div className="mt-8 flex flex-wrap gap-3">
                                    {exp.tags.map((tag, i) => (
                                    <span
                                    key={i}
                                    className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs text-blue-700"
                                    >
                                    {tag}
                                    </span>
                                     ))}
                                  </div> */}
                            </motion.div>
                          </div>
                      </div>
                      );
                       })}
                    </div>
                  </div>
                </div>
    
    </section>
  );
}