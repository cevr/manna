/**
 * A path the app has no page for: what v2's web server answers it with, a
 * plain-text "404 Not Found", drawn as a browser draws plain text (its
 * monospace at 13px, in the system's text and canvas colours, 8px in).
 */
export default function NotFound() {
  return (
    <pre
      style={{
        position: 'fixed',
        inset: 0,
        margin: 0,
        padding: 8,
        fontFamily: 'monospace',
        fontSize: 13,
        whiteSpace: 'pre-wrap',
        color: 'CanvasText',
        backgroundColor: 'Canvas',
      }}
    >
      404 Not Found
    </pre>
  );
}
