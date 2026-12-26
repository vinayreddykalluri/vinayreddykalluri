/** One header for every inner page, so the title always starts in one place. */
export function PageHeader({
  title,
  lede,
  children,
}: {
  title: string;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="shell pb-10 pt-12 md:pb-14 md:pt-20">
      <h1 className="title-page max-w-[22ch]">{title}</h1>
      {lede ? <p className="measure mt-5 text-lg text-muted md:text-xl">{lede}</p> : null}
      {children ? <div className="mt-7">{children}</div> : null}
    </header>
  );
}
