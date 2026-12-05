const words = ["Buy", "Sell", "Rent", "Lease"];

/** Continuously scrolling strip of service words between the hero and property types. */
export default function Ticker() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {Array.from({ length: 3 }).flatMap((_, r) =>
        words.map((w) => (
          <li key={`${r}-${w}`} className="flex items-center">
            <span className="px-6 font-sans text-[2.6rem] font-extrabold uppercase leading-none tracking-[0.04em] text-orange sm:px-10 sm:text-6xl lg:text-7xl">{w}</span>
            <span className="text-2xl text-teal sm:text-3xl" aria-hidden>✦</span>
          </li>
        )),
      )}
    </ul>
  );

  return (
    <div className="group relative overflow-hidden border-y border-charcoal/10 py-7 sm:py-9" aria-label="Buy, Sell, Rent, Lease" role="region">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ivory to-transparent sm:w-32" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ivory to-transparent sm:w-32" aria-hidden />
    </div>
  );
}
