"use client";

import { Hero } from "@/components/sections/Hero";
import { Summary } from "@/components/sections/Summary";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Profiles } from "@/components/sections/Profiles";
import { EducationAwards } from "@/components/sections/EducationAwards";
import { DigitalTwin } from "@/components/sections/DigitalTwin";
import { Footer } from "@/components/sections/Footer";

export default function PortfolioPage() {
    return (
        <div className="site">
            <Hero />
            <main>
                <Summary />
                <Experience />
                <Skills />
                <Projects />
                <Profiles />
                <EducationAwards />
                <Footer />
            </main>
            <DigitalTwin />
        </div>
    );
}