
import { motion } from "motion/react";
import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineSparkles,
} from "react-icons/hi2";

const testimonials = [
  {
    name: "Alex Morgan",
    role: "Frontend Developer",
    initials: "AM",
    avatar: "from-violet-500 to-indigo-600",
    quote:
      "The structured interview practice and feedback experience helped me understand what to work on instead of simply repeating the same preparation routine.",
    tag: "Interview Preparation",
  },
  {
    name: "Sarah Williams",
    role: "UI/UX Designer",
    initials: "SW",
    avatar: "from-pink-500 to-rose-600",
    quote:
      "Having resume analysis and career guidance in one place makes the preparation process feel much more organized and focused.",
    tag: "Career Development",
  },
  {
    name: "Daniel Carter",
    role: "Software Engineer",
    initials: "DC",
    avatar: "from-blue-500 to-cyan-600",
    quote:
      "I like the idea of getting specific insights after practice. It gives me a clearer direction for improving my technical interview skills.",
    tag: "AI Feedback",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-indigo-100/60 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-violet-100/60 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-700">
            <HiOutlineChatBubbleLeftRight className="text-sm" />
            Community Voices
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Every Great Career
            <span className="block bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Starts With Growth.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Preparing for an opportunity is a journey. Discover the kind of
            focused preparation experience IntervexaAI is designed to support.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -7 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-[#fafaff] p-7 transition-all duration-300 hover:border-violet-200 hover:bg-white hover:shadow-[0_25px_60px_-30px_rgba(99,102,241,0.3)]"
            >
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-200/30 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="text-sm">★</span>
                  ))}
                </div>

                <HiOutlineSparkles className="text-2xl text-violet-200 transition-colors group-hover:text-violet-500" />
              </div>

              <blockquote className="relative mt-7 flex-1">
                <span className="text-5xl font-serif leading-none text-violet-200">
                  “
                </span>

                <p className="-mt-2 text-sm leading-7 text-slate-600">
                  {testimonial.quote}
                </p>
              </blockquote>

              <div className="relative mt-7 border-t border-slate-200/80 pt-5">
                <span className="mb-5 inline-flex rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-violet-700">
                  {testimonial.tag}
                </span>

                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.avatar} text-xs font-extrabold text-white shadow-md`}
                  >
                    {testimonial.initials}
                  </div>

                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900">
                      {testimonial.name}
                    </h3>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Closing Note */}
        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-200">
            <HiOutlineSparkles className="text-xl" />
          </div>

          <p className="text-xs font-semibold text-slate-500">
            Your next success story can start with better preparation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
