import type { Metadata } from "next";
import { Lexend, Inter, JetBrains_Mono } from "next/font/google";
import { getLocale } from "@/utils/locale";
import NavigationProgress from "@/components/NavigationProgress";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "Party Lab Rules Hub",
  description: "ค้นหาและดูกฎเกมปาร์ตี้",
};

const RootLayout = async ({ children }: { children: React.ReactNode }) => {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      className={`${lexend.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem('party-lab-theme');if(s){var t=JSON.parse(s)?.state?.theme;if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider />
        <NavigationProgress />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
