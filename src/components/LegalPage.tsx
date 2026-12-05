export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="pb-24 pt-36 lg:pt-44">
      <article className="container-site max-w-3xl">
        <p className="label text-charcoal/80">Legal</p>
        <h1 className="mt-4 text-[2.6rem] leading-tight text-charcoal sm:text-6xl">{title}</h1>
        <p className="mt-3 text-[14px] text-charcoal/80">Last updated: {updated}</p>
        <div className="mt-10 space-y-5 text-[16px] leading-relaxed text-charcoal/80 [&_h2]:mt-10 [&_h2]:text-[1.7rem] [&_h2]:text-charcoal [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">{children}</div>
      </article>
    </div>
  );
}
