
import { motion } from "motion/react";
import {
  HiOutlineSparkles,
  HiOutlineArrowRight,
  HiOutlineRocketLaunch,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

const FinalCTASection = ({ onGetStarted }) => {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-br from-[#17102f] via-[#302078] to-[#4338ca] px-6 py-16 shadow-[0_30px_90px_-30px_rgba(79,70,229,0.5)] sm:px-12 lg:px-20 lg:py-20">
        {/* Background Decorations */}
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-5 -top-16 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-violet-400/20 blur-[100px]" />
        <div className="pointer-events-none absolute right-1/3 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-indigo-400/20 blur-[100px]" />

        {/* Decorative Stars */}
        <div className="pointer-events-none absolute right-[12%] top-[15%] text-3xl text-white/20">
          ✦
        </div>
        <div className="pointer-events-none absolute bottom-[20%] right-[25%] text-xl text-white/20">
          ✧
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mx-auto max-w-3xl text-center"
        >
          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
            <HiOutlineSparkles className="text-sm text-violet-200" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-100">
              Your Next Chapter Starts Now
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Ready to Turn
            <span className="block bg-gradient-to-r from-violet-200 via-indigo-200 to-white bg-clip-text text-transparent">
              Potential Into Progress?
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-indigo-100/75 sm:text-base">
            Your dream opportunity deserves your best preparation. Start
            practicing with intelligent AI agents, discover your strengths,
            and take the next step toward your career goals.
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.button
              type="button"
              onClick={onGetStarted}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 text-sm font-extrabold text-violet-700 shadow-xl shadow-black/10 transition-all hover:bg-violet-50 sm:w-auto"
            >
              Start Your Journey
              <HiOutlineArrowRight className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <div className="flex items-center gap-2 text-xs font-semibold text-white/70">
              <HiOutlineRocketLaunch className="text-lg text-violet-200" />
              Your future is worth preparing for.
            </div>
          </div>

          {/* Trust Points */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 border-t border-white/15 pt-8">
            {[
              "AI-powered preparation",
              "Personalized insights",
              "Career-focused learning",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-[10px] font-semibold text-indigo-100/80"
              >
                <HiOutlineCheckCircle className="text-sm text-emerald-300" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTASection;
