import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "SISTECH CAFE",
  description: "Local Coffee brewed by Extraordinary Women in Indonesia",
  openGraph: {
    title: "SISTECH CAFE",
    description: "Local Coffee brewed by Extraordinary Women in Indonesia",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>

      <body className="font-poppins">
        {children}
      </body>
    </html>
  );
}