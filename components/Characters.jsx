"use client";

import { motion } from "framer-motion";
import ScrollAnimation from "./ScrollAnimation";

const characterList = [
  {
    name: "Simoun",
    subtitle: "The Vengeful Visionary",
    description:
      "Once Crisostomo Ibarra, now reborn as a mysterious jeweler. His heart, once full of love for Maria Clara, has turned to stone. He moves through Manila's elite circles, plotting revolution through manipulation and violence. A tragic anti-hero who sacrifices his soul for his nation's freedom.",
    symbol: "☥",
    traits: ["Revenge", "Cunning", "Tragic"],
    quote: '"I have no fatherland, no family, no love, no God."',
    color: "from-crimson/20",
  },
  {
    name: "Basilio",
    subtitle: "The Reluctant Revolutionary",
    description:
      "A medical student who carries the scars of his tragic past. Orphaned by the Guardia Civil, he has worked tirelessly to rise from poverty. Caught between his dreams of a better future and Simoun's call to arms, he represents the Filipino youth torn between hope and desperation.",
    symbol: "✦",
    traits: ["Ambitious", "Conflicted", "Resilient"],
    quote: '"I have suffered much, but I have not lost hope."',
    color: "from-dark-brown/30",
  },
  {
    name: "Isagani",
    subtitle: "The Passionate Poet",
    description:
      "A fiery poet and idealist who believes in the power of words and love. Deeply in love with Paulita Gomez, he represents the romantic soul of the revolution — willing to fight for his beliefs, yet vulnerable to the cruel realities of colonial society.",
    symbol: "✧",
    traits: ["Idealistic", "Passionate", "Romantic"],
    quote: '"Love and freedom are the only causes worth dying for."',
    color: "from-gold/20",
  },
  {
    name: "Padre Florentino",
    subtitle: "The Moral Compass",
    description:
      "A Filipino priest who serves as the novel's moral voice. Unlike the corrupt Spanish friars, he embodies true Christian virtue. In the novel's climax, he delivers Rizal's ultimate message: true freedom comes from moral reform, education, and patience — not violent revolution.",
    symbol: "✙",
    traits: ["Wise", "Compassionate", "Principled"],
    quote: '"There is no slavery more degrading than the slavery of the mind."',
    color: "from-cream/10",
  },
  {
    name: "Juli",
    subtitle: "The Innocent Sacrifice",
    description:
      "Basilio's beloved, a young woman from San Diego whose tragic fate embodies the suffering of the Filipino people under colonial rule. Her story is a heartbreaking reminder of how the innocent are often the first casualties of an unjust system.",
    symbol: "✿",
    traits: ["Devoted", "Pure", "Tragic"],
    quote: '"Even in darkness, I chose to believe in light."',
    color: "from-crimson/15",
  },
];

export default function Characters() {
  return (
    <section
      id="characters"
      className="relative py-24 sm:py-32 bg-worn"
    >
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollAnimation>
          <div className="text-center mb-20">
            <span className="text-gold/60 text-sm tracking-[0.3em] uppercase">
              The Players
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mt-4 mb-6">
              <span className="gradient-text">Characters</span>
            </h2>
            <div className="ornament justify-center mb-6" />
            <p className="text-cream/60 max-w-2xl mx-auto text-lg leading-relaxed">
              Each soul in this story carries a piece of the Filipino spirit
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {characterList.map((character, index) => (
            <ScrollAnimation key={character.name} delay={index * 0.15}>
              <motion.div
                className="group h-full bg-dark-card/80 backdrop-blur-sm border border-gold/10 rounded-xl overflow-hidden hover:border-gold/30 card-hover"
                whileHover={{ y: -8 }}
              >
                <div
                  className={`h-2 bg-gradient-to-r ${character.color} to-transparent`}
                />

                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-gold/30 text-3xl">
                      {character.symbol}
                    </span>
                    <span className="text-gold/40 text-xs tracking-widest uppercase">
                      Character
                    </span>
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-cream mb-1">
                    {character.name}
                  </h3>
                  <p className="text-gold/70 text-sm mb-4 italic">
                    {character.subtitle}
                  </p>

                  <p className="text-cream/60 text-sm leading-relaxed mb-6">
                    {character.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {character.traits.map((trait) => (
                      <span
                        key={trait}
                        className="px-3 py-1 text-xs border border-gold/20 rounded-full text-gold/60"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>

                  <div className="border-t border-gold/10 pt-4">
                    <p className="text-cream/40 text-xs italic leading-relaxed">
                      {character.quote}
                    </p>
                  </div>
                </div>
              </motion.div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
