/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import ImpactStats from "./components/ImpactStats";
import CausesEffects from "./components/CausesEffects";
import Lifecycle from "./components/Lifecycle";
import FiveRs from "./components/FiveRs";
import CaseStudy from "./components/CaseStudy";
import Solutions from "./components/Solutions";
import Interactive from "./components/Interactive";
import Action from "./components/Action";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary-container selection:text-surface">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <ImpactStats />
        <CausesEffects />
        <Lifecycle />
        <FiveRs />
        <CaseStudy />
        <Solutions />
        <Action />
        <Interactive />
      </main>
      <Footer />
    </div>
  );
}

