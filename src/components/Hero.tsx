import Link from "next/link";
import photo from "@/assets/hero.jpg";

const intro =
  "I’m an iOS engineer at AllTrails. Outside of work I enjoy driving my Miata, making espresso, hiking, walking my dogs and working on computers.";
const alt = "Alex at the Grand Canyon";
const frame = "bg-offwhite shadow-[0_8px_24px_rgba(38,51,42,0.15)]";
const inline = "py-3 text-ink underline hover:text-accent";

function Links() {
  return (
    <>
      See what I do <Link href="/engineering" className={inline}>during the week</Link> and{" "}
      <Link href="/weekends" className={inline}>in my free time</Link>.
    </>
  );
}

export function Hero() {
  return (
    <>
      <section className="flex flex-col gap-5 px-4 pt-7 sm:hidden">
        <div className="flex items-center gap-[18px]">
          <figure className={`w-[136px] shrink-0 -rotate-3 px-2 pt-2 pb-1.5 ${frame}`}>
            <img src={photo.src} width={photo.width} height={photo.height} alt={alt} className="aspect-square h-auto w-full object-cover" />
            <figcaption className="pt-2 pb-0.5 text-xs text-muted">Grand Canyon</figcaption>
          </figure>
          <div className="min-w-0">
            <h1 className="text-4xl font-bold leading-[1.1] tracking-[-0.02em]">Alex<br />Sanna</h1>
            <p className="mt-2 text-[13px] font-bold text-accent">San Francisco, CA</p>
          </div>
        </div>
        <p className="text-[17px] leading-[1.6] text-muted">{intro}</p>
        <p className="text-[15px] leading-[1.6] text-muted"><Links /></p>
      </section>

      <section className="mx-auto box-content hidden max-w-[1080px] grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] items-center gap-12 px-6 py-16 sm:grid">
        <div className="flex flex-col gap-5">
          <p className="text-[15px] font-bold text-accent">San Francisco, CA</p>
          <h1 className="text-[56px] font-bold leading-[1.2] tracking-[-0.02em]">Alex Sanna</h1>
          <p className="text-[21px] leading-[1.65] text-muted">{intro}</p>
          <p className="text-lg leading-[1.65] text-muted"><Links /></p>
        </div>
        <figure className={`rotate-2 px-3.5 pt-3.5 pb-2 ${frame}`}>
          <img src={photo.src} width={photo.width} height={photo.height} alt={alt} className="aspect-[6/5] h-auto w-full object-cover" />
          <figcaption className="pt-2.5 pb-1 text-sm text-muted">Grand Canyon</figcaption>
        </figure>
      </section>
    </>
  );
}