"use client";

import { motion } from "framer-motion";
import ScrollAnimation from "./ScrollAnimation";

export default function Ending() {
  return (
    <section
      id="ending"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-crimson/10 to-dark" />
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(201,168,76,0.1) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <ScrollAnimation>
          <span className="text-gold/40 text-sm tracking-[0.3em] uppercase">
            Epilogue
          </span>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold mt-6 mb-8 leading-tight">
            <span className="gradient-text">
              The Revolution Continues
            </span>
          </h2>
        </ScrollAnimation>

        <ScrollAnimation delay={0.4}>
          <div className="space-y-6 text-lg sm:text-xl text-cream/70 leading-relaxed max-w-3xl mx-auto">
            <p>
              Rizal did not take up arms. He did not lead armies or command
              battalions. He held a pen — and with it, he wrote a nation into
              existence.
            </p>
            <p>
              El Filibusterismo ends not with a victory, but with a question.
              Simoun&apos;s revolution fails. His bombs do not explode. His
              carefully laid plans crumble into dust. But the idea — the burning,
              unquenchable idea of freedom — survives.
            </p>
            <p className="text-gold italic">
              &quot;Where there are no tyrants, there can be no slaves. Where
              there is no ignorance, there can be no oppression.&quot;
            </p>
            <p>The novel is Simoun&apos;s tragedy. But it is Rizal&apos;s triumph.</p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.7}>
          <motion.div
            className="mt-12 inline-block"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="border border-gold/30 rounded-2xl p-8 sm:p-12 bg-dark-card/40 backdrop-blur-sm">
              <span className="text-gold/30 text-5xl block mb-6">✦</span>
              <p className="text-cream/80 text-xl sm:text-2xl font-serif italic leading-relaxed max-w-xl mx-auto">
                &quot;The glory of saving a country is not in taking up arms for
                it, but in suffering for it and working for its redemption.&quot;
              </p>
              <p className="text-gold/60 mt-6 text-sm tracking-widest uppercase">
                — José Rizal
              </p>
            </div>
          </motion.div>
        </ScrollAnimation>

        <ScrollAnimation delay={1}>
          <div className="mt-16 pb-12">
            <div className="ornament justify-center mb-8" />
            <p className="text-cream/40 text-sm max-w-lg mx-auto leading-relaxed">
              This story was created to honor the legacy of Dr. José Rizal and
              the enduring spirit of the Filipino people. His words live on.
            </p>
            <p className="text-gold/60 text-xs mt-4 tracking-widest uppercase">
              El Filibusterismo • 1891
            </p>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
