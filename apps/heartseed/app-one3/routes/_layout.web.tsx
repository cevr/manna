import { App } from '../ui/App';

export default function RootLayout() {
  return (
    <html lang="en-US">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <title>Heartseed</title>
      </head>
      <body style={{ margin: 0, display: 'flex', flexDirection: 'column', height: '100dvh' }}>
        <App />
      </body>
    </html>
  );
}
