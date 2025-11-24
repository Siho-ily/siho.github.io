import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: "Siho's Git Blog",
    description: 'Git + Markdown + Next.js로 만든 개인 블로그',
    icons: {
        icon: [
            {
                url: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">📝</text></svg>'
            }
        ]
    }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ko">
            <body className="bg-gray-50 text-gray-900">
                {/* 전체 화면 높이 확보 + 가운데 정렬 느낌 */}
                <div className="min-h-screen">{children}</div>
            </body>
        </html>
    );
}
