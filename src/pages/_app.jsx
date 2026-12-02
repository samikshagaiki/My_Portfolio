import '@/styles/globals.css';
import { ThemeProvider } from '@/lib/themeContext';
import Head from 'next/head';

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <Head>
        <title>Samiksha Gaiki — Creative Developer & UI/Web Designer</title>
        <meta name="description" content="Personal portfolio of Samiksha Gaiki — Full-stack developer and web designer crafting creative interactive experiences with solid color harmonies." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/guide/cat-companion.png" />
      </Head>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
