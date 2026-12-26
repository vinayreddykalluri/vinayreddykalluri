import { RecordField } from "@/components/record-field";

/** Every inner page opens on the same field the homepage story ends in. */
export function PageHeader({ title, lede }: { title: string; lede?: string }) {
  return (
    <header className="field relative mb-14 overflow-hidden md:mb-20" data-ground="field">
      <RecordField />
      <div className="shell relative flex min-h-[24rem] flex-col justify-end pb-12 pt-32 md:min-h-[30rem] md:pb-16">
        <h1 className="title-page max-w-[14ch] overflow-hidden pb-[0.1em]">
          <span className="enter-up block">{title}</span>
        </h1>
        {lede ? <p className="enter mt-5 max-w-[46ch] text-lg md:text-xl">{lede}</p> : null}
      </div>
    </header>
  );
}
