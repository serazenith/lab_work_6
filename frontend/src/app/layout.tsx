import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bookshelf — Interactive Book Catalog",
  description: "Lesson 6 learning project: React components, props, state, and events",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
