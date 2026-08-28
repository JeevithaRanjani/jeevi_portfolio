import { Menu, X, ArrowUpRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useState } from "react";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Capabilities", to: "/capabilities" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4"
      aria-label="Main navigation"
    >
      {/* OUTER GLASS CONTAINER */}
      <div
        className="
          relative
          mx-auto
          max-w-7xl
          rounded-[28px]
          border border-white/60
          bg-white/55
          backdrop-blur-2xl
          shadow-[0_10px_50px_rgba(15,23,42,0.10)]
          supports-[backdrop-filter]:bg-white/45
        "
      >
        {/* TOP GLOW */}
        <div
          className="
            pointer-events-none
            absolute
            inset-x-10
            -top-px
            h-px
            bg-gradient-to-r
            from-transparent
            via-blue-400/70
            to-transparent
          "
        />

        <div className="flex items-center justify-between px-4 py-3 sm:px-5">
          <NavLink
            to="/"
            onClick={closeMenu}
            className="group flex items-center gap-3"
          >
            <div
              className="
                relative
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-2xl
                bg-slate-950
                shadow-lg
                transition-all
                duration-300
                group-hover:rotate-3
                group-hover:scale-105
              "
            >
              {/* Glow */}
              <div
                className="
                  absolute
                  -inset-[1px]
                  rounded-2xl
                  bg-gradient-to-br
                  from-blue-500
                  via-violet-500
                  to-cyan-400
                  opacity-70
                  blur-[3px]
                  -z-10
                "
              />

              <span className="font-serif text-sm font-bold tracking-tight text-white">
                JR
              </span>

              {/* Small status dot */}
              <span
                className="
                  absolute
                  -right-1
                  -top-1
                  h-3
                  w-3
                  rounded-full
                  border-2
                  border-white
                  bg-emerald-400
                "
              />
            </div>

            {/* Brand */}
            <div className="hidden sm:block">
              <p className="text-[15px] font-bold tracking-tight text-slate-950">
                Jeevitha Ranjani
              </p>

              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
                Full Stack Developer
              </p>
            </div>
          </NavLink>

          {/* ================= DESKTOP NAV ================= */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center">

              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `
          relative
          rounded-xl
          px-4
          py-2.5
          text-[13px]
          font-medium
          transition-all
          duration-300

          ${
            isActive
              ? `
                bg-white
                text-slate-950
                shadow-[0_5px_20px_rgba(15,23,42,0.08)]
              `
              : `
                text-slate-500
                hover:bg-white/70
                hover:text-slate-950
              `
          }
          `
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}

                      {isActive && (
                        <span
                          className="
                  absolute
                  bottom-1
                  left-1/2
                  h-1
                  w-1
                  -translate-x-1/2
                  rounded-full
                  bg-blue-600
                "
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="hidden md:flex items-center ml-auto">
            {/* Availability */}
            <div
              className="
      hidden
      xl:flex
      items-center
      gap-2
      rounded-2xl
      border
      border-emerald-100
      bg-emerald-50/70
      px-3
      py-2.5
    "
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="
          absolute
          inline-flex
          h-full
          w-full
          animate-ping
          rounded-full
          bg-emerald-400
          opacity-70
        "
                />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>

              <span className="text-[11px] font-semibold text-emerald-700">
                Available
              </span>
            </div>

            {/* CTA */}
            <NavLink
              to="/contact"
              className="
      group
      ml-2
      flex
      items-center
      gap-2
      rounded-2xl
      bg-slate-950
      px-4
      py-2.5
      text-[13px]
      font-semibold
      text-white
      shadow-[0_8px_25px_rgba(15,23,42,0.18)]
      transition-all
      duration-300
      hover:-translate-y-0.5
      hover:bg-blue-600
    "
            >
                
              Let's talk

              <ArrowUpRight
                size={15}
                className="
        transition-transform
        duration-300
        group-hover:translate-x-0.5
        group-hover:-translate-y-0.5
      "
              />
            </NavLink>
          </div>

          {/* ================= MOBILE BUTTON ================= */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-2xl
              border
              border-white/70
              bg-white/70
              text-slate-800
              shadow-sm
              transition-all
              duration-300
              hover:bg-white
              md:hidden
            "
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* ================= MOBILE MENU ================= */}
        {isMenuOpen && (
          <div className="px-3 pb-3 md:hidden">
            <div
              className="
                rounded-[24px]
                border
                border-white/70
                bg-white/70
                p-2
                shadow-[0_15px_50px_rgba(15,23,42,0.12)]
                backdrop-blur-2xl
              "
            >
              {/* Mobile availability */}
              <div
                className="
                  mb-2
                  flex
                  items-center
                  justify-between
                  rounded-2xl
                  bg-slate-950
                  px-4
                  py-3
                "
              >
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span
                      className="
                        absolute
                        inline-flex
                        h-full
                        w-full
                        animate-ping
                        rounded-full
                        bg-emerald-400
                      "
                    />

                    <span
                      className="
                        relative
                        inline-flex
                        h-2
                        w-2
                        rounded-full
                        bg-emerald-400
                      "
                    />
                  </span>

                  <span className="text-xs font-medium text-white">
                    Available for opportunities
                  </span>
                </div>

                <span className="text-[10px] uppercase tracking-wider text-slate-400">
                  2026
                </span>
              </div>

              {/* Links */}
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `
                    flex
                    items-center
                    justify-between
                    rounded-2xl
                    px-4
                    py-3.5
                    text-sm
                    font-medium
                    transition-all
                    duration-200

                    ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-700 hover:bg-slate-50"
                    }
                    `
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>

                      <span
                        className={`
                          h-1.5
                          w-1.5
                          rounded-full
                          ${isActive ? "bg-blue-600" : "bg-slate-200"}
                        `}
                      />
                    </>
                  )}
                </NavLink>
              ))}

              {/* Mobile CTA */}
              <NavLink
                to="/contact"
                onClick={closeMenu}
                className="
                  group
                  mt-2
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  bg-blue-600
                  px-4
                  py-3.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-lg
                  shadow-blue-600/20
                  transition-all
                  hover:bg-blue-700
                "
              >
                Let's talk
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
