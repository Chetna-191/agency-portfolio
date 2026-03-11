import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import LoadingScreen from "@/components/LoadingScreen";

export const metadata: Metadata = {
  title: "Chetna Studio",
  description: "Creative Digital Agency",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <LoadingScreen />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}