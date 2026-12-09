import { App } from '../ui/App';

export default function RootLayout() {
  return (
    <html lang="en-US">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="color-scheme" content="light dark" />
        <title>Hymnal</title>
      </head>
      <body
        style={{
          margin: 0,
          display: 'flex',
          flexDirection: 'column',
          height: '100dvh',
          fontFamily:
            '-apple-system, "system-ui", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        }}
      >
        <App />
      </body>
    </html>
  );
}
