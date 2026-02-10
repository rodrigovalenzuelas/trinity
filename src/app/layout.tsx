import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Trinity | Unlock Your Cosmic Blueprint",
  description: "Ancient wisdom meets modern algorithms. Decode your numerology, astrology, and discover your Trinity Score.",
  keywords: ["numerology", "astrology", "zodiac", "birth chart", "life path number", "cosmic", "trinity score"],
  openGraph: {
    title: "Trinity | Unlock Your Cosmic Blueprint",
    description: "Ancient wisdom meets modern algorithms. Decode your numerology, astrology, and discover your Trinity Score.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${spaceGrotesk.variable} font-sans antialiased min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
