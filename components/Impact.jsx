"use client";

import ScrollAnimation from "./ScrollAnimation";

export default function Impact() {
  return (
    <section
      id="impact"
      className="relative py-24 sm:py-32 bg-worn overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollAnimation>
          <div className="text-center mb-20">
            <span className="text-gold/60 text-sm tracking-[0.3em] uppercase">
              Legacy
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mt-4 mb-6">
              Historical <span className="gradient-text">Impact</span>
            </h2>
            <div className="ornament justify-center mb-6" />
            <p className="text-cream/60 max-w-2xl mx-auto text-lg leading-relaxed">
              How a novel changed the course of a nation&apos;s history
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              number: "1896",
              title: "The Philippine Revolution",
              desc: "Rizal's execution on December 30, 1896, ignited a full-scale revolution. Katipuneros carried copies of his novels into battle. El Filibusterismo became the unofficial handbook of the revolution, its themes of justice and freedom inspiring a nation to rise.",
            },
            {
              number: "1900s",
              title: "The Birth of a National Identity",
              desc: "In the American colonial period, Rizal's works were studied in schools, shaping the Filipino national identity. His novels became required reading, teaching generations about critical thinking, patriotism, and the dangers of tyranny.",
            },
            {
              number: "Today",
              title: "A Timeless Relevance",
              desc: "El Filibusterismo remains profoundly relevant in the 21st century. Its themes of corruption, inequality, and the struggle for justice resonate in modern Philippines and across the world. The novel continues to inspire activists, scholars, and dreamers.",
            },
          ].map((item, index) => (
            <ScrollAnimation key={item.number} delay={index * 0.15}>
              <div className="bg-dark-card/60 backdrop-blur-sm border border-gold/10 rounded-xl p-8 hover:border-gold/30 transition-all duration-500 h-full">
                <span className="text-gold font-mono text-sm">
                  {item.number}
                </span>
                <h3 className="text-xl font-serif font-bold text-cream mt-3 mb-4">
                  {item.title}
                </h3>
                <p className="text-cream/60 leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation>
          <div className="relative bg-gradient-to-r from-crimson/10 via-dark-card to-crimson/5 border border-gold/10 rounded-2xl p-8 sm:p-12 text-center">
            <div className="absolute inset-0 bg-grid opacity-10 rounded-2xl" />
            <div className="relative z-10">
              <span className="text-gold/40 text-4xl block mb-6">†</span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream mb-4">
                The Immortal Legacy
              </h3>
              <p className="text-cream/60 max-w-3xl mx-auto leading-relaxed">
                Rizal&apos;s El Filibusterismo was more than a novel — it was a
                prophecy. Written in a foreign land, printed in secret, smuggled
                past colonial censors — its words reached a nation hungry for
                freedom. Today, it stands as a testament to the power of
                literature to change the world. Every Filipino who reads it
                inherits Rizal&apos;s question:{" "}
                <span className="text-gold italic">
                  &quot;What will you sacrifice for freedom?&quot;
                </span>
              </p>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}
