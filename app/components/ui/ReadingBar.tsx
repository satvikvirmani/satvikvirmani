/** Scaled by the --progress variable the scroll loop writes onto this bar. */
export default function ReadingBar({ color }: { color?: string }) {
  return <div className="reading-bar" style={color ? { background: color } : undefined} aria-hidden="true" />;
}
