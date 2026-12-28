
import { motion } from "motion/react";
import {
  HiOutlineSparkles,
  HiOutlineArrowUpRight,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlineArrowUp,
} from "react-icons/hi2";
import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
} from "react-icons/fa6";

const footerLinks = {
  Platform: [
    { label: "AI Resume Analysis", href: "#features" },
    { label: "Mock Interviews", href: "#features" },
    { label: "Personalized Feedback", href: "#features" },
    { label: "Career Roadmap", href: "#features" },
  ],
  Explore: [
    { label: "Home", href: "#hero" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Why IntervexaAI", href: "#why-intervexa" },
    { label: "FAQs", href: "#faq" },
  ],
};

const socialLinks = [
  {
    icon: FaGithub,
    href: "https://github.com/yeasin-riyad",
    label: "GitHub",
  },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/",
    label: "LinkedIn",
  },
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/",
    label: "Facebook",
  },
];

// Smooth scrolling handler
const handleScroll = (event, href) => {
  if (!href.startsWith("#")) return;

  event.preventDefault();

  const target = document.querySelector(href);

  if (target) {
    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    // Update URL without jumping
    window.history.replaceState(null, "", href);
  }
};

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white px-5 pt-16 sm:px-8 lg:px-12">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-violet-100/50 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-10">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <a
              href="#hero"
              onClick={(e) => handleScroll(e, "#hero")}
              className="group inline-flex items-center gap-2.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-200 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                <HiOutlineSparkles className="text-xl" />
              </div>

              <span className="text-xl font-black tracking-tight text-slate-900">
                Intervexa<span className="text-violet-600">AI</span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              Your intelligent companion for interview preparation and career
              growth. Practice smarter, discover your potential, and move
              confidently toward your next opportunity.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors duration-300 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
                  >
                    <Icon className="text-sm" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Navigation Columns */}
          {Object.entries(footerLinks).map(([heading, links], index) => (
            <motion.div
              key={heading}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.12 }}
            >
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-900">
                {heading}
              </h3>

              <ul className="mt-6 space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleScroll(e, link.href)}
                      className="group inline-flex items-center gap-1.5 text-sm text-slate-500 transition-all duration-300 hover:translate-x-1 hover:text-violet-700"
                    >
                      {link.label}

                      <HiOutlineArrowUpRight className="text-xs opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-900">
              Get In Touch
            </h3>

            <p className="mt-6 text-sm leading-7 text-slate-500">
              Have questions or suggestions? We'd love to hear from you.
            </p>

            <a
              href="mailto:contact@intervexa.ai"
              className="group mt-5 flex items-center gap-3 text-sm font-semibold text-slate-700 transition-colors hover:text-violet-700"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600 transition-all duration-300 group-hover:bg-violet-600 group-hover:text-white">
                <HiOutlineEnvelope className="text-lg" />
              </span>
              Contact Us
            </a>

            <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                <HiOutlineMapPin className="text-lg" />
              </span>
              Built for ambitious learners
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 py-6 text-center sm:flex-row sm:text-left"
        >
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-slate-800">IntervexaAI.</span>{" "}
            All rights reserved.
          </p>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            Made with

            <motion.span
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="text-rose-500"
            >
              ♥
            </motion.span>

            by

            <a
              href="https://github.com/yeasin-riyad"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-slate-800 transition-colors hover:text-violet-600"
            >
              Yeasin Riyad
            </a>
          </div>

          {/* Back To Top */}
          <a
            href="#hero"
            onClick={(e) => handleScroll(e, "#hero")}
            className="group inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition-colors hover:text-violet-700"
          >
            Back to top

            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-violet-200 group-hover:bg-violet-50">
              <HiOutlineArrowUp className="text-sm" />
            </span>
          </a>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
