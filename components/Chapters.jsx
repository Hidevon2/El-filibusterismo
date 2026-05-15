"use client";

import { motion } from "framer-motion";
import ScrollAnimation from "./ScrollAnimation";

const chapters = [
  {
    number: "I",
    title: "Simoun&apos;s Return",
    subtitle: "The Jeweler of Baghdad",
    content:
      "After thirteen years abroad, Crisostomo Ibarra returns to the Philippines as the mysterious and wealthy Simoun — a jeweler who has ingratiated himself with the colonial elite. But beneath his gems and finery lies a heart consumed by vengeance. He moves through Manila&apos;s high society, planting seeds of revolution disguised as luxury.",
    color: "from-crimson/20 to-transparent",
    icon: "☥",
  },
  {
    number: "II",
    title: "Corruption of Power",
    subtitle: "The Cancer of Colonial Rule",
    content:
      "The novel paints a scathing portrait of Spanish colonial society: corrupt friars who abuse their spiritual authority, officials who sell justice to the highest bidder, and a system designed to keep the Filipino people oppressed and ignorant. Students are denied education, the powerless are exploited, and dignity is a luxury few can afford.",
    color: "from-dark-brown/40 to-transparent",
    icon: "⚜",
  },
  {
    number: "III",
    title: "The Revolution Unfolds",
    subtitle: "From Reform to Rebellion",
    content:
      "Simoun orchestrates a series of events designed to ignite a revolution. He manipulates the desperate and the idealistic alike — from the students who dream of a Spanish academy to the impoverished masses yearning for change. His master plan involves a poisoned champagne toast at a wedding, intending to engulf Manila in chaos.",
    color: "from-crimson/30 to-transparent",
    icon: "⚔",
  },
  {
    number: "IV",
    title: "Moral Lessons",
    subtitle: "The Cost of Vengeance",
    content:
      "As the story reaches its climax, Rizal weaves profound moral questions into the narrative. Is violence ever justified? Can a nation built on bloodshed truly be free? Through Padre Florentino&apos;s final words, Rizal offers his answer: true freedom comes not from revenge, but from education, moral integrity, and the quiet courage of the human spirit.",
    color: "from-gold/20 to-transparent",
    icon: "✧",
  },
];

export default function Chapters() {
  return (
    <section
      id="chapters"
      className="relative py-24 sm:py-32 bg-dark"
    >
      <div className="absolute inset-0 bg-worn" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollAnimation>
          <div className="text-center mb-20">
            <span className="text-gold/60 text-sm tracking-[0.3em] uppercase">
              The Narrative
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mt-4 mb-6">
              Story <span className="gradient-text">Chapters</span>
            </h2>
            <div className="ornament justify-center mb-6" />
            <p className="text-cream/60 max-w-2xl mx-auto text-lg leading-relaxed">
              A journey through darkness, hope, and the birth of a nation&apos;s
              consciousness
            </p>
          </div>
        </ScrollAnimation>

        <div className="space-y-12 sm:space-y-16">
          {chapters.map((chapter, index) => (
            <ScrollAnimation key={chapter.number} delay={index * 0.2}>
              <motion.div
                className="group relative bg-dark-card/60 backdrop-blur-sm border border-gold/10 rounded-2xl overflow-hidden hover:border-gold/30 transition-all duration-500"
                whileHover={{ scale: 1.01 }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${chapter.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                />

                <div className="relative p-8 sm:p-12">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-gold/30 font-serif text-6xl sm:text-7xl leading-none">
                      {chapter.number}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-gold/20 to-transparent" />
                    <span className="text-gold/40 text-2xl">
                      {chapter.icon}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream mb-2">
                    {chapter.title}
                  </h3>
                  <p className="text-gold/60 text-sm sm:text-base mb-6 italic">
                    {chapter.subtitle}
                  </p>
                  <p className="text-cream/60 leading-relaxed text-sm sm:text-base max-w-3xl">
                    {chapter.content}
                  </p>
                </div>
              </motion.div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
