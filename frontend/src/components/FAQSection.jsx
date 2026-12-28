
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  HiOutlinePlus,
  HiOutlineSparkles,
  HiOutlineQuestionMarkCircle,
} from "react-icons/hi2";

const faqs = [
  {
    question: "What is IntervexaAI?",
    answer:
      "IntervexaAI is an AI-powered interview preparation and career development platform. It brings together resume analysis, AI interview practice, personalized feedback, and career learning roadmaps.",
  },
  {
    question: "How does the AI interview practice work?",
    answer:
      "You can practice through AI-powered interview sessions designed around different interview types and career roles. The platform helps you evaluate your responses and identify areas where you can improve.",
  },
  {
    question: "Can IntervexaAI analyze my resume?",
    answer:
      "Yes. The Resume Agent is designed to analyze your resume, identify potential weaknesses, and provide suggestions to help you present your skills and experience more effectively.",
  },
  {
    question: "What kind of feedback will I receive?",
    answer:
      "The Feedback Agent is designed to provide insights into your interview performance, highlight strengths, identify improvement areas, and help you understand your next steps.",
  },
  {
    question: "Does IntervexaAI provide a learning roadmap?",
    answer:
      "Yes. The Roadmap Agent is designed to help you identify skill gaps and organize learning recommendations around your career goals.",
  },
  {
    question: "Is IntervexaAI suitable for beginners?",
    answer:
      "Yes. Whether you are preparing for your first interview, changing careers, or improving your existing skills, you can use the platform to organize your preparation and practice at your own pace.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section id="faq" className="relative overflow-hidden bg-[#f8f8ff] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-violet-200/30 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Left Intro */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-700">
              <HiOutlineQuestionMarkCircle className="text-sm" />
              FAQs
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Questions?
              <span className="block bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                We've Got Answers.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
              Everything you need to know about preparing smarter with
              IntervexaAI. Can't find what you're looking for? Reach out to our
              team.
            </p>

            <div className="mt-9 inline-flex items-center gap-3 rounded-2xl border border-violet-100 bg-white p-4 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <HiOutlineSparkles className="text-xl" />
              </div>

              <div>
                <p className="text-xs font-extrabold text-slate-900">
                  Still curious?
                </p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Your preparation journey starts here.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-violet-200 shadow-[0_12px_35px_-25px_rgba(99,102,241,0.4)]"
                      : "border-slate-200/80 hover:border-violet-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                  >
                    <span
                      className={`text-sm font-bold transition-colors ${
                        isOpen ? "text-violet-700" : "text-slate-800"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 bg-violet-600 text-white"
                          : "bg-violet-50 text-violet-600"
                      }`}
                    >
                      <HiOutlinePlus className="text-lg" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                          <div className="border-t border-slate-100 pt-4">
                            <p className="text-xs leading-7 text-slate-500 sm:text-sm">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
