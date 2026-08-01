import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "스밈 — 마음에 스민 장소의 기록",
  description: "빛, 소리, 향기와 분위기로 남기는 조용한 공간 아카이브",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
