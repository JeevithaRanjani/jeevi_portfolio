import {
  FaEnvelope,
  FaPhone,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-50 py-24 px-6">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-blue-300/20 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-300/20 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Selected Work
          </span>
        </div>

        <div className="flex justify-between items-end mt-8 mb-16">
          <h2 className="font-serif text-[46px] lg:text-[72px] leading-none">
          Let's build something
           <span className="italic text-blue-500">
            {" "}
            remarkable.
          </span>
          — craft.
        </h2>
        </div>

          <p className="mt-6 max-w-2xl text-lg text-slate-600">
            Whether you're a recruiter, founder, or designer —
            I read every message and reply within 24 hours.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Side */}
          <div className="space-y-5">
            {[
  {
    icon: FaEnvelope,
    title: "Email",
    value: "jeevimadheswaran06@gmail.com",
  },
  {
    icon: FaPhone,
    title: "Phone",
    value: "+91 73059 61737",
  },
  {
    icon: FaLinkedinIn,
    title: "LinkedIn",
    value: "linkedin.com/in/jeevitha-ranjani",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Location",
    value: "Avarampalayam, Coimbatore - 641006",
  },
].map((item, index) => (
              <div
                key={index}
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
              </div>
            ))}

            {/* Availability */}
            <div className="rounded-3xl border border-white/40 bg-white/60 p-6 backdrop-blur-xl shadow-lg">
              <p className="text-xs uppercase tracking-[3px] text-slate-500">
                Currently
              </p>

              <div className="mt-4 flex items-start gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-500" />

                <p className="text-slate-700">
                  Open to Full-Stack / Web Developer roles
                  and select freelance work.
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
                  rows={6}
                  placeholder="Tell me about your project..."
                  className="w-full rounded-2xl border border-slate-200 bg-white/70 p-4 outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  Avg. reply time • under 24h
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