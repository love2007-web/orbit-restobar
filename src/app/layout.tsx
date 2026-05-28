import "@/app/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orbit RestoBar | Premium Luxury Lounge & Restaurant",
  description:
    "Ibadan's premier 24-hour sensory dining, mixology cocktails, and VIP rooftop nightlife experiences. Where Luxury Meets Flavor.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased selection:bg-amber-500 selection:text-black">
        {children}
      </body>
    </html>
  );
}
