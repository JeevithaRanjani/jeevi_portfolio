import ProjectSlider from "./ProjectSlider";
import { FiArrowUpRight } from "react-icons/fi";

const ProjectCard = ({ project, index }) => {
  return (
    <div
      className="
      group
      relative
      overflow-hidden
      rounded-[40px]
      bg-white/80
      backdrop-blur-xl
      border
      border-white
      shadow-[0_25px_80px_rgba(15,23,42,.08)]
      transition-all
      duration-700
      hover:-translate-y-2
      hover:shadow-[0_35px_90px_rgba(37,99,235,.18)]
      "
    >
      {/* Glow */}

      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">

        <div className="absolute -top-32 -left-24 w-80 h-80 rounded-full bg-blue-300/20 blur-[120px]" />

        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-cyan-300/20 blur-[120px]" />

      </div>

      {/* Number */}

      <div className="absolute top-8 right-10">

        <h1 className="text-[110px] font-black text-slate-100 leading-none select-none">

          {project.id}

        </h1>

      </div>

      <div className="relative z-10 p-10">

        <div className="mb-6">

          <span className="uppercase tracking-[0.25em] text-xs text-blue-600">

            {project.category}

          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-black text-slate-900">

            {project.title}

          </h2>

          <p className="mt-5 text-slate-600 leading-8 max-w-2xl">

            {project.description}

          </p>

        </div>

        {/* Laptop */}

        <div className="relative mt-10">

          <div
            className="
            rounded-[28px]
            bg-gradient-to-br
            from-slate-900
            via-slate-800
            to-slate-900
            p-4
            transition-all
            duration-700
            group-hover:scale-[1.02]
            "
          >
            <div className="overflow-hidden rounded-[20px] bg-black">

              <ProjectSlider
                images={project.images}
                title={project.title}
              />

            </div>

            <div className="mx-auto mt-4 h-2 w-40 rounded-full bg-slate-600"></div>

          </div>

        </div>

        {/* Tags */}

        <div className="mt-8 flex flex-wrap gap-3">

          {project.tags.map((tag) => (

            <span
              key={tag}
              className="
              rounded-full
              border
              border-slate-200
              bg-white
              px-4
              py-2
              text-sm
              transition
              duration-300
              hover:bg-blue-600
              hover:text-white
              hover:border-blue-600
              "
            >
              {tag}
            </span>

          ))}

        </div>

        {/* Buttons */}

        <div className="mt-10 flex gap-4">

          <button
            className="
            flex
            items-center
            gap-2
            rounded-full
            bg-gradient-to-r
            from-blue-600
            to-cyan-500
            px-7
            py-3
            text-white
            font-medium
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-xl
            "
          >
            Live Preview

            <FiArrowUpRight />

          </button>

          <button
            className="
            rounded-full
            border
            border-slate-200
            bg-white
            px-7
            py-3
            transition
            duration-300
            hover:border-blue-500
            hover:text-blue-600
            "
          >
            Case Study
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProjectCard;