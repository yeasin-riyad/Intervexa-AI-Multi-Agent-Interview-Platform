
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import LoginModal from "../components/LoginModal";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import Footer from "../components/Footer";

// New homepage sections
import HowItWorksSection from "../components/HowItWorksSection";
import WhyIntervexaSection from "../components/WhyIntervexaSection";
import TestimonialsSection from "../components/TestimonialsSection";
import FAQSection from "../components/FAQSection";
import FinalCTASection from "../components/FinalCTASection";

const Home = ({ user, setUser }) => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const navigate = useNavigate();

  const openLogin = () => {
    setIsLoginOpen(true);
  };

  const handleGetStarted = () => {
    if (user) {
      navigate("/dashboard", {
        state: { openCreateInterview: true },
      });
    } else {
      openLogin();
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f7f8]">
      <Navbar
        user={user}
        setUser={setUser}
        onLoginClick={openLogin}
      />

      {/* 01 - Hero */}
      <HeroSection onGetStarted={handleGetStarted} />

      {/* 02 - AI Agents & Platform Features */}
      <FeaturesSection />

      {/* 03 - How the platform works */}
      <HowItWorksSection onGetStarted={handleGetStarted} />

      {/* 04 - Platform advantages */}
      <WhyIntervexaSection />

      {/* 05 - User experiences */}
      <TestimonialsSection />

      {/* 06 - Frequently asked questions */}
      <FAQSection />

      {/* 07 - Final conversion section */}
      <FinalCTASection onGetStarted={handleGetStarted} />

      {/* Footer */}
      <Footer />

      {/* Authentication Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        setUser={setUser}
      />
    </main>
  );
};

export default Home;
