import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      <body className="bg-canvas dark:bg-darkCanvas text-ink dark:text-darkInk antialiased selection:bg-pastelButter dark:selection:bg-darkGold selection:text-ink">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
