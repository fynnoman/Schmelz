import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "./components/header";
import { Footer } from "./components/footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sportgemeinschaft Schmelz e. V. · Seit 1963",
    template: "%s · SG Schmelz",
  },
  description:
    "Acht Sportangebote. Ein Verein. Eine Gemeinschaft. Breitensport im Saarland seit 1963. Badminton, Judo, Ju-Jutsu, Kendo, Bogenschießen, Tauchen, Easy Fit und Kinderturnen.",
  metadataBase: new URL("https://www.sg-schmelz.de"),
  openGraph: {
    title: "Sportgemeinschaft Schmelz e. V.",
    description:
      "Acht Sportangebote. Ein Verein. Eine Gemeinschaft. Seit 1963 im Saarland.",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
