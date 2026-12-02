import type { Metadata } from "next";
import "@fontsource-variable/nunito-sans/wght.css";
import "@fontsource-variable/rubik/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tashinga Investments | Groceries, Wholesale & Kitchenware in Norton",
  description:
    "Shop everyday groceries, wholesale staples and quality kitchenware at Tashinga Investments in Norton, Zimbabwe. Five convenient branches across Katanga, Govans and Knowe.",
  applicationName: "Tashinga Investments",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
