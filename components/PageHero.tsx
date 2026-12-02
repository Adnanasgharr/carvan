import Image from "next/image";
import { LoadReveal } from "./motion";
import { Button, PreTitle } from "./ui";

type Props = {
  image: string;
  label: string;
  title: string;
  text: string;
  cta?: { label: string; href: string };
};

/** Original inner-page hero: rounded photo, left-to-right dark gradient, title bottom-left, text + button bottom-right. */
export default function PageHero({ image, label, title, text, cta }: Props) {
  return (
    <section className="container-full">
      <div className="relative overflow-hidden rounded-card bg-ink">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(270deg,transparent_45%,#000)] opacity-70" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        <div className="relative z-10 grid items-end gap-10 px-5 pb-10 pt-56 sm:px-10 lg:grid-cols-[2fr_1.1fr] lg:gap-[70px] lg:px-20 lg:pb-[50px] lg:pt-[330px]">
          <div>
            <LoadReveal i={0}>
              <PreTitle tone="light">{label}</PreTitle>
            </LoadReveal>
            <LoadReveal i={1}>
              <h1 className="max-w-[14ch] text-[clamp(2.6rem,6.5vw,5.75rem)] font-semibold leading-[1.02] text-white">{title}</h1>
            </LoadReveal>
          </div>
          <LoadReveal i={2} className="grid justify-items-start gap-8 lg:pb-5">
            <p className="max-w-md text-lg text-white/80">{text}</p>
            {cta && <Button href={cta.href}>{cta.label}</Button>}
          </LoadReveal>
        </div>
      </div>
    </section>
  );
}
