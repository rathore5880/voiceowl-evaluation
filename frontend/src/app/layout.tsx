import "./globals.css";
import type { Metadata } from "next";
import { ReactQueryProvider } from "./providers";
import { APP_NAME } from "@/constants/app";

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Small UI to test the VoiceOwl transcription API"
};

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ReactQueryProvider>{props.children}</ReactQueryProvider>
      </body>
    </html>
  );
}
