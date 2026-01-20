import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter as planned
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "보라매페이 | 당신의 든든한 금융 파트너",
    description: "안전하고 신뢰할 수 있는 보라매페이 금융 상품을 만나보세요.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ko">
            <body className={inter.className}>
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}
