import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
    const setInitialTheme = `
        (function() {
            try {
                const theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            } catch (e) {}
        })();
    `;

    return (
        <Html lang="ko">
            <Head>
                <script dangerouslySetInnerHTML={{ __html: setInitialTheme }} />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
