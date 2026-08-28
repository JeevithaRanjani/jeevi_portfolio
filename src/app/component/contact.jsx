import {
  FaEnvelope,
  FaPhone,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 relative overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-50 py-24 px-6">
      {/* Background Blur */}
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
            GET IN TOUCH
          </span>
        </div>

          <h2 className="mt-8 font-serif text-[46px] lg:text-[70px] leading-[0.95] tracking-[-2px]">
          Let's build something{" "}
            <span className="italic bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent">
            remarkable together.
          </span>
        
        </h2>

          <div className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-transparent"></div>

          <p className="mt-8 max-w-3xl text-lg leading-[1.7] font-Inter ui-sans-serif system-ui text-[13px] text-gray-600">
           Open to Full Stack and PHP Developer opportunities, freelance projects, and collaborations on modern web applications.
          </p>
          
        </div><br></br>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Side */}
          <div className="space-y-5">
            {[
  {
    icon: FaEnvelope,
    title: "Email",
    value: "jeevimadheswaran06@gmail.com",
    href: "mailto:jeevimadheswaran06@gmail.com",
  },
  {
    icon: FaPhone,
    title: "Phone",
    value: "+91 73059 61737",
    href: "tel:+917305961737",
  },
  {
    icon: FaLinkedinIn,
    title: "LinkedIn",
    value: "linkedin.com/in/jeevitha-ranjani",
    href: "https://www.linkedin.com/in/jeevitha-ranjani",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Location",
    value: "Avarampalayam, Coimbatore - 641006",
  },
].map((item, index) => (
              <a
                key={index}
                href={item.href}
                target={item.title === "LinkedIn" ? "_blank" : undefined}
                rel={item.title === "LinkedIn" ? "noreferrer" : undefined}
                className="group flex items-center justify-between rounded-3xl border border-white/40 bg-white/60 p-5 backdrop-blur-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white">
                    <item.icon size={20} />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">
                      {item.title}
                    </p>

                    <p className="font-medium text-slate-900">
                      {item.value}
                    </p>
                  </div>
                </div>

                <span className="text-slate-400 transition group-hover:text-blue-500">
                  ↗
                </span>
              </a>
            ))}

            {/* Availability */}
            <div className="rounded-3xl border border-white/40 bg-white/60 p-6 backdrop-blur-xl shadow-lg">
              <p className="text-xs uppercase tracking-[3px] text-slate-500">
                Currently
              </p>

              <div className="mt-4 flex items-start gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-500" />

                <p className="text-slate-700">
                  Open to Full Stack / PHP Developer roles and freelance opportunities.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="rounded-[32px] border border-white/40 bg-white/60 p-8 backdrop-blur-xl shadow-xl">
            <form className="space-y-6">
              <div>
                <label className="mb-2 block text-sm text-slate-600">
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-slate-200 bg-white/70 p-4 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-600">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full rounded-2xl border border-slate-200 bg-white/70 p-4 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-600">
                  Message
                </label>

                <textarea
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full rounded-2xl border border-slate-200 bg-white/70 p-4 outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  Available for professional opportunities
                </span>

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-full bg-slate-900 px-8 py-4 text-white transition hover:bg-blue-600"
                >
                  Send message
                  <FaPaperPlane size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}