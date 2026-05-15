"use client";

import { motion } from "framer-motion";
import ScrollAnimation from "./ScrollAnimation";

const themes = [
  {
    title: "Revenge vs Reform",
    subtitle: "The Central Conflict",
    content:
      "Simoun embodies the path of revenge — using violence and manipulation to achieve his ends. Through him, Rizal explores the question: can a just society be built on bloodshed? Padre Florentino's final sermon offers Rizal's answer — reform through education and moral transformation, not vengeance. The novel argues that revenge corrupts the soul of the oppressed, making them no better than the oppressor.",
    icon: "⚖",
  },
  {
    title: "Nationalism",
    subtitle: "The Birth of a Nation",
    content:
      "El Filibusterismo is a powerful call to national consciousness. Rizal portrays a Philippines where Filipinos are strangers in their own land — denied education, dignity, and self-determination. The novel argues that true nationalism begins with self-respect and the courage to imagine a nation free from colonial rule. Every character's struggle is, in some way, a struggle for national identity.",
    icon: "✦",
  },
  {
    title: "Education and Freedom",
    subtitle: "The Key to Liberation",
    content:
      "The students' fight for a Spanish academy is more than a petition — it's a battle for intellectual freedom. Rizal, himself a product of education abroad, believed that ignorance is the root of oppression. The novel shows how colonial powers maintain control by keeping the masses uneducated. Knowledge, for Rizal, is the first and most essential weapon of revolution.",
    icon: "✧",
  },
  {
    title: "Sacrifice",
    subtitle: "The Price of Change",
    content:
      "Every character in El Filibusterismo pays a price. Juli sacrifices her honor and ultimately her life. Basilio sacrifices his peace of mind. Simoun sacrifices his humanity. Isagani sacrifices his love. Through their suffering, Rizal illustrates a profound truth: meaningful change demands sacrifice. The question is not whether to sacrifice, but what to sacrifice for.",
    icon: "†",
  },
];

export default function Themes() {
  return (
    <section
      id="themes"
      className="relative py-24 sm:py-32 bg-dark"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-crimson/5 to-dark" />
        <div className="absolute inset-0 bg-grid opacity-10" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollAnimation>
          <div className="text-center mb-20">
            <span className="text-gold/60 text-sm tracking-[0.3em] uppercase">
              Analysis
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mt-4 mb-6">
              Themes &{" "}
              <span className="gradient-text">Philosophy</span>
            </h2>
            <div className="ornament justify-center mb-6" />
            <p className="text-cream/60 max-w-2xl mx-auto text-lg leading-relaxed">
              The soul of a revolution lies not in its battles, but in its ideas
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {themes.map((theme, index) => (
            <ScrollAnimation key={theme.title} delay={index * 0.15}>
              <motion.div
                className="relative bg-dark-card/60 backdrop-blur-sm border border-gold/10 rounded-xl p-8 hover:border-gold/30 transition-all duration-500 h-full group"
                whileHover={{ scale: 1.02 }}
              >
                <span className="text-3xl mb-4 block text-gold/40">
                  {theme.icon}
                </span>

                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-serif font-bold text-cream">
                    {theme.title}
                  </h3>
                </div>

                <p className="text-gold/60 text-sm mb-4 italic">
                  {theme.subtitle}
                </p>

                <p className="text-cream/60 leading-relaxed text-sm">
                  {theme.content}
                </p>

                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
