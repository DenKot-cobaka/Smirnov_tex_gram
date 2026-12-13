import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Переезд с семьёй",
  description: "Список и сравнение жилья перед переездом",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
