/** Re-mounts on every navigation, so the ink curtain sweeps away on each route change. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="curtain" aria-hidden="true" />
      {children}
    </>
  );
}
