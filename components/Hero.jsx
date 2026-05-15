"use client";

import { motion } from "framer-motion";
import Typewriter from "./Typewriter";
import ScrollAnimation from "./ScrollAnimation";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-dark">
        <div className="old-manila-skyline opacity-60" />
        <div className="old-manila-vignette" />
        <div className="old-manila-grain" />
        <div className="old-manila-light" />
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark/60" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <ScrollAnimation delay={0.2}>
          <div className="ornament mb-8">
            <span className="text-gold/40 text-sm tracking-[0.3em] uppercase">
              Jose Rizal • 1891
            </span>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={0.4}>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight">
            <span className="gradient-text">El Filibusterismo</span>
            <br />
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-cream/80 font-normal italic">
              The Revolution of a Broken Hero
            </span>
          </h1>
        </ScrollAnimation>

        <ScrollAnimation delay={0.7}>
          <p className="text-lg sm:text-xl text-cream/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            <Typewriter
              text="In the shadows of tyranny, a revolution was born — not of swords, but of words that would echo through centuries."
              speed={30}
              delay={1000}
            />
          </p>
        </ScrollAnimation>

        <ScrollAnimation delay={1.5}>
          <motion.button
            onClick={() => {
              document
                .getElementById("biography")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-3 px-8 py-4 border border-gold/40 rounded-full text-gold hover:bg-gold/10 transition-all duration-500"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="tracking-widest uppercase text-sm">
              Begin the Journey
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 group-hover:translate-y-1 transition-transform"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
            </svg>
          </motion.button>
        </ScrollAnimation>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-gold/40"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
