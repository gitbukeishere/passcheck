import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PassCheck - Нууц үг шалгагч",
  description:
    "Нууц үг таахад амархан эсэх болон алдагдсан жагсаалтад байгаа эсэхийг шалгана.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
