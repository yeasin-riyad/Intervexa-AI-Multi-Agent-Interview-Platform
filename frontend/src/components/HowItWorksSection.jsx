
import { motion } from "motion/react";
import {
  HiOutlineUserPlus,
  HiOutlineDocumentArrowUp,
  HiOutlineChatBubbleLeftRight,
  HiOutlineArrowRight,
  HiOutlineSparkles,
} from "react-icons/hi2";

const steps = [
  {
    number: "01",
    icon: HiOutlineUserPlus,
    title: "Create Your Profile",
    description:
      "Get started by creating your account and setting up your professional profile. Tell IntervexaAI about your career goals.",
    tag: "Get started in minutes",
  },
  {
    number: "02",
    icon: HiOutlineDocumentArrowUp,
    title: "Practice & Get Analyzed",
    description:
      "Upload your resume, practice AI-powered interviews, and let intelligent agents evaluate your skills and performance.",
    tag: "AI-powered preparation",
  },
  {
    number: "03",
    icon: HiOutlineChatBubbleLeftRight,
    title: "Improve & Grow",
    description:
      "Receive actionable feedback, discover your weak areas, and follow a personalized roadmap toward your next opportunity.",
    tag: "Your growth journey",
  },
];

const HowItWorksSection = ({ onGetStarted }) => {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet-100/60 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-indigo-100/60 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-700">
            <HiOutlineSparkles className="text-sm" />
            Simple Process
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            From Preparation to
            <span className="block bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Career Confidence.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Your interview preparation journey doesn't have to be complicated.
            Follow three simple steps and make every practice session count.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.15 }}
                whileHover={{ y: -7 }}
                className="group relative rounded-3xl border border-slate-200/80 bg-[#fafaff] p-7 transition-all duration-300 hover:border-violet-200 hover:bg-white hover:shadow-[0_25px_60px_-30px_rgba(99,102,241,0.3)] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-200 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="text-2xl" />
                  </div>

                  <span className="text-5xl font-black tracking-tighter text-slate-100 transition-colors group-hover:text-violet-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-8 text-lg font-extrabold tracking-tight text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {step.description}
                </p>

                <div className="mt-7 flex items-center gap-2 border-t border-slate-200/70 pt-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-bold text-slate-600">
                    {step.tag}
                  </span>
                </div>

                {index !== 2 && (
                  <div className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-violet-100 bg-white text-violet-500 shadow-sm lg:flex">
                    <HiOutlineArrowRight />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button
            type="button"
            onClick={onGetStarted}
            className="group inline-flex items-center gap-3 rounded-xl bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-slate-300/40 transition-all hover:-translate-y-1 hover:bg-violet-700"
          >
            Start Your Journey
            <HiOutlineArrowRight className="transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
