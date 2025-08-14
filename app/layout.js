import { Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata = {
  title: "Website Sekolah",
  description: "Scholl",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={` ${kanit.variable} antialiased`}>{children}</body>
    </html>
  );
}
