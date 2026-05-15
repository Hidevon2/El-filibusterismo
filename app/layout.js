import "./globals.css";

export const metadata = {
  title: "El Filibusterismo: The Revolution of a Broken Hero",
  description:
    "An immersive storytelling experience exploring Jose Rizal's El Filibusterismo — a tale of revolution, betrayal, and the birth of Filipino nationalism.",
  keywords: [
    "Jose Rizal",
    "El Filibusterismo",
    "Philippine Revolution",
    "Filipino nationalism",
    "Noli Me Tangere",
    "Simoun",
    "Philippine literature",
  ],
  openGraph: {
    title: "El Filibusterismo: The Revolution of a Broken Hero",
    description:
      "Journey through Jose Rizal's revolutionary novel. Explore themes of revenge, reform, and the Filipino spirit.",
    type: "website",
    locale: "en_PH",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-dark text-cream antialiased">{children}</body>
    </html>
  );
}
