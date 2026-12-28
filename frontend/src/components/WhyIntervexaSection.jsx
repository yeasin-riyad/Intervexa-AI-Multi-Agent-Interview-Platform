
import { motion } from "motion/react";
import {
  HiOutlineSparkles,
  HiOutlineShieldCheck,
  HiOutlineLightBulb,
  HiOutlineChartBar,
  HiOutlineCheckCircle,
  HiOutlineArrowTrendingUp,
  HiOutlineCpuChip,
} from "react-icons/hi2";

const benefits = [
  {
    icon: HiOutlineCpuChip,
    title: "Specialized AI Assistance",
    description:
      "Get support from dedicated AI agents for resume analysis, interview practice, feedback, and career planning.",
  },
  {
    icon: HiOutlineLightBulb,
    title: "Actionable Recommendations",
    description:
      "Understand exactly where you need improvement with practical insights instead of generic suggestions.",
  },
  {
    icon: HiOutlineChartBar,
    title: "Progress You Can Measure",
    description:
      "Monitor your interview performance and recognize how your preparation improves over time.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Prepare With Confidence",
    description:
      "Build stronger communication, technical knowledge, and interview readiness through consistent practice.",
  },
];

const WhyIntervexaSection = () => {
  return (
    <section id="why-intervexa" className="relative overflow-hidden bg-[#f8f8ff] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="pointer-events-none absolute -right-40 top-10 h-[450px] w-[450px] rounded-full bg-violet-200/30 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-700">
            <HiOutlineSparkles className="text-sm" />
            Why IntervexaAI
          </span>

          <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Stop Guessing.
            <span className="block bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Start Improving.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
            Traditional preparation often leaves you wondering what to improve
            next. IntervexaAI brings your preparation tools together and turns
            your practice into a more focused learning experience.
          </p>

          <div className="mt-9 space-y-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="group flex gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-100 bg-white text-violet-600 shadow-sm transition-all duration-300 group-hover:bg-violet-600 group-hover:text-white">
                    <Icon className="text-xl" />
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {benefit.title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-6 text-slate-500 sm:text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, x: 35, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-violet-300/40 via-indigo-200/30 to-purple-300/40 blur-2xl" />

          <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-5 shadow-[0_30px_80px_-30px_rgba(79,70,229,0.3)] sm:p-7">
            {/* Visual Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white">
                  <HiOutlineSparkles className="text-xl" />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    AI Preparation Hub
                  </h3>
                  <p className="mt-1 text-[10px] text-slate-400">
                    Your personal growth overview
                  </p>
                </div>
              </div>

              <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[9px] font-bold text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Active
              </span>
            </div>

            {/* Performance Card */}
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-violet-700 via-indigo-700 to-indigo-900 p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-medium text-white/60">
                    Your preparation journey
                  </p>
                  <h3 className="mt-2 text-2xl font-black">
                    Keep Growing.
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                  <HiOutlineArrowTrendingUp className="text-2xl" />
                </div>
              </div>

              <div className="mt-6 flex items-end justify-between">
                <div>
                  <p className="text-[9px] text-white/60">
                    Illustrative progress
                  </p>
                  <p className="mt-1 text-sm font-bold">Your skills, your pace</p>
                </div>
                <HiOutlineChartBar className="text-3xl text-violet-200" />
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "76%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.4 }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-300 to-white"
                />
              </div>
            </div>

            {/* AI Agents */}
            <div className="mt-6">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-xs font-extrabold text-slate-900">
                  Your AI Support Team
                </h4>
                <span className="text-[9px] font-semibold text-violet-600">
                  4 Specialists
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    name: "Resume Agent",
                    detail: "Resume analysis",
                    icon: "📄",
                    color: "bg-blue-50",
                  },
                  {
                    name: "Interview Agent",
                    detail: "Mock interview practice",
                    icon: "🎙️",
                    color: "bg-violet-50",
                  },
                  {
                    name: "Feedback Agent",
                    detail: "Performance insights",
                    icon: "📊",
                    color: "bg-emerald-50",
                  },
                  {
                    name: "Roadmap Agent",
                    detail: "Personalized learning",
                    icon: "🎯",
                    color: "bg-amber-50",
                  },
                ].map((agent, index) => (
                  <motion.div
                    key={agent.name}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${agent.color} text-lg`}>
                        {agent.icon}
                      </div>

                      <div>
                        <p className="text-[11px] font-bold text-slate-800">
                          {agent.name}
                        </p>
                        <p className="mt-1 text-[9px] text-slate-400">
                          {agent.detail}
                        </p>
                      </div>
                    </div>

                    <HiOutlineCheckCircle className="text-lg text-emerald-500" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="absolute -bottom-7 -left-3 hidden items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-xl shadow-indigo-950/10 sm:flex lg:-left-10"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <HiOutlineCheckCircle className="text-2xl" />
            </div>
            <div>
              <p className="text-[11px] font-extrabold text-slate-900">
                Built Around Your Goals
              </p>
              <p className="mt-1 text-[9px] text-slate-400">
                A more focused way to prepare
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyIntervexaSection;
