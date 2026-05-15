"use client";

import ScrollAnimation from "./ScrollAnimation";

const milestones = [
  {
    year: "1861",
    title: "Birth of a Visionary",
    description:
      "Jose Protacio Rizal Mercado y Alonso Realonda was born in Calamba, Laguna. His mother, Teodora Alonso, would be his first teacher, igniting a love for literature and learning.",
    icon: "★",
  },
  {
    year: "1882",
    title: "The Education Abroad",
    description:
      "Rizal traveled to Spain, studying medicine and philosophy at the Universidad Central de Madrid. He became a polyglot, mastering 22 languages, and began writing his first novel.",
    icon: "◆",
  },
  {
    year: "1887",
    title: "Noli Me Tangere",
    description:
      'Published his first novel "Noli Me Tangere" (Touch Me Not), exposing the corruption of the Spanish colonial government and the Catholic Church in the Philippines.',
    icon: "●",
  },
  {
    year: "1891",
    title: "El Filibusterismo",
    description:
      "Published the sequel, a darker and more revolutionary novel. Written in Ghent, Belgium, it explored themes of revenge, revolution, and the cost of freedom.",
    icon: "▲",
  },
  {
    year: "1892",
    title: "La Liga Filipina",
    description:
      "Founded the civic organization La Liga Filipina, advocating for peaceful reform. He was arrested just days later and exiled to Dapitan.",
    icon: "■",
  },
  {
    year: "1896",
    title: "The Final Stand",
    description:
      "Executed by firing squad in Bagumbayan (now Luneta Park) on December 30. His death sparked the Philippine Revolution, fulfilling the prophecy of El Filibusterismo.",
    icon: "†",
  },
];

export default function Biography() {
  return (
    <section
      id="biography"
      className="relative py-24 sm:py-32 bg-worn"
    >
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollAnimation>
          <div className="text-center mb-20">
            <span className="text-gold/60 text-sm tracking-[0.3em] uppercase">
              The Man Behind the Novel
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mt-4 mb-6">
              <span className="gradient-text">José Rizal</span>
            </h2>
            <div className="ornament justify-center mb-6" />
            <p className="text-cream/60 max-w-2xl mx-auto text-lg leading-relaxed">
              Patriot, physician, novelist, polyglot — a man whose pen proved
              mightier than the sword, whose words built a nation.
            </p>
          </div>
        </ScrollAnimation>

        <div className="relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/40 via-gold/20 to-transparent -translate-x-1/2 hidden sm:block" />

          {milestones.map((milestone, index) => (
            <ScrollAnimation
              key={milestone.year}
              delay={index * 0.15}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <div
                className={`relative flex flex-col sm:flex-row items-start gap-6 sm:gap-12 mb-16 sm:mb-20 ${
                  index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                <div
                  className={`flex-1 ${index % 2 === 0 ? "sm:text-right" : "sm:text-left"}`}
                >
                  <div className="bg-dark-card/80 backdrop-blur-sm border border-gold/10 rounded-xl p-6 sm:p-8 hover:border-gold/30 transition-all duration-500">
                    <span className="text-gold font-mono text-sm">
                      {milestone.year}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-cream mt-2 mb-3">
                      {milestone.title}
                    </h3>
                    <p className="text-cream/60 leading-relaxed text-sm sm:text-base">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-dark border-2 border-gold/40 items-center justify-center text-gold text-sm">
                  {milestone.icon}
                </div>

                <div className="flex-1 hidden sm:block" />
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
