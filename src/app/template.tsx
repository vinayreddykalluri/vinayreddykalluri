/** Remounts on every navigation, which replays the entrance wipe. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="page-wipe" aria-hidden="true" />
      {children}
    </>
  );
}
