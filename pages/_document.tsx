import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" style={{ backgroundColor: '#fdf9f0' }}>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Signika+Negative:wght@300;400;600;700&family=Cairo:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <style dangerouslySetInnerHTML={{ __html: `
          html, body {
            background-color: #ffffff;
            color: #818282;
            margin: 0;
            padding: 0;
            font-family: 'Signika Negative', 'Cairo', sans-serif;
          }
          h1, h2, h3, h4, h5, h6 {
            font-family: 'Signika Negative', 'Cairo', sans-serif;
            color: #151616;
          }
          html.dark, html.dark body {
            background-color: #0b1a0e;
            color: #e0eae2;
          }
        ` }} />
      </Head>
      <body className="font-sans bg-background text-on-surface">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

