import Link from "next/link";
import photo from "@/assets/hero.jpg";

const inline = "py-3 text-ink underline hover:text-accent";

export function Hero() {
  return (
    <section className="mx-auto box-content grid max-w-[1080px] grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] items-center gap-12 px-6 py-16">
      <div className="flex flex-col gap-5">
        <p className="text-[15px] font-bold text-accent">San Francisco, CA</p>
        <h1 className="text-[56px] font-bold leading-[1.2] tracking-[-0.02em]">Alex Sanna</h1>
        <p className="text-[21px] leading-[1.65] text-muted">
          iOS Engineer at AllTrails, based in the SF Bay Area. In my free time, I love a good espresso, a scenic drive, and adventuring with my pets. I also write about engineering, design, and my more technical hobbies on this site. 
        </p>
        <p className="text-lg leading-[1.65] text-muted">
          Stick around and check out my <Link href="/engineering" className={inline}>latest projects</Link> and{" "}
          <Link href="/weekends" className={inline}>weekend adventures!</Link>.
        </p>
      </div>
      <figure className="rotate-2 bg-offwhite px-3.5 pt-3.5 pb-2 shadow-[0_8px_24px_rgba(38,51,42,0.15)]">
        <img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt="White Miata parked on a rainy mountain highway"
          className="aspect-[6/5] h-auto w-full object-cover"
        />
        <figcaption className="pt-2.5 pb-1 text-sm text-muted">South Rim Grand Canyon, Arizona</figcaption>
      </figure>
    </section>
  );
}