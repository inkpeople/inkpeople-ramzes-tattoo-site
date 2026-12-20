import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "RAMZES — Tattoo Artist | Новосибирск",
  description: "Электронная визитка RAMZES. Портфолио, социальные сети, карты и онлайн-запись через Tattoo Manager.",
  keywords: ["RAMZES", "тату Новосибирск", "тату мастер", "татуировка", "Tattoo Manager"],
  applicationName: "RAMZES Digital Card",
  openGraph: {
    title: "RAMZES — Tattoo Artist",
    description: "Татуировки с характером. Портфолио, контакты и онлайн-запись.",
    locale: "ru_RU",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#09090c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <head>
        <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
      </head>
      <body>{children}</body>
    </html>
  );
}
