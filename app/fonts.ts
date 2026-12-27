import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";

// The only file to change when your own fonts arrive. Put the .woff2 files in app/fonts/ and use:
//   import localFont from "next/font/local";
//   export const display = localFont({ src: "./fonts/YourFont.woff2", variable: "--font-display-src" });
export const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display-src" });
export const body = Geist({ subsets: ["latin"], variable: "--font-body-src" });
export const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono-src" });
