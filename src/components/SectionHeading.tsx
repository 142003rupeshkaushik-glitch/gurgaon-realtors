import Reveal from "./Reveal";
import clsx from "clsx";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export default function SectionHeading({ eyebrow, title, intro, align = "left", tone = "dark", className }: Props) {
  const light = tone === "light";
  return (
    <Reveal className={clsx(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <p className={clsx("label flex items-center gap-3", align === "center" && "justify-center", light ? "text-teal" : "text-charcoal/80")}>
        <span className="h-px w-8 bg-orange" aria-hidden />
        {eyebrow}
      </p>
      <h2 className={clsx("mt-5 text-[2.35rem] leading-[1.06] sm:text-5xl lg:text-[3.6rem]", light ? "text-ivory" : "text-charcoal")}>{title}</h2>
      {intro && <p className={clsx("mt-6 max-w-xl text-[16px] leading-relaxed sm:text-[17px]", align === "center" && "mx-auto", light ? "text-ivory/75" : "text-charcoal/80")}>{intro}</p>}
    </Reveal>
  );
}
