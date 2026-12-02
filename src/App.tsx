/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PlatformSection from "./components/PlatformSection";
import ArchitectureSection from "./components/ArchitectureSection";
import SolutionsSection from "./components/SolutionsSection";
import SecuritySection from "./components/SecuritySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-[#F5F5F5]">
        <Navbar />
        <main>
          <Hero />
          <PlatformSection />
          <ArchitectureSection />
          <SolutionsSection />
          <SecuritySection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
