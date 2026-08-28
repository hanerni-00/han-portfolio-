"use client";

import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { useLocale } from "@/components/LocaleProvider";

export default function Home() {
  const { dict } = useLocale();

  return (
    <div id="top" className="flex min-h-full flex-col">
      <Header />

      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <Image
          src="/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="anim-ken object-cover"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(105deg,rgba(10,14,18,0.82)_0%,rgba(10,14,18,0.55)_48%,rgba(10,14,18,0.28)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(31,111,102,0.28),transparent_55%)]"
          aria-hidden
        />

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 md:px-8 md:pb-24">
          <p className="anim-rise text-xs tracking-[0.28em] text-hero-muted uppercase">
            {dict.brand.location} · {dict.brand.title}
          </p>
          <h1 className="anim-rise anim-rise-delay-1 mt-5 font-display text-[clamp(4.5rem,18vw,9.5rem)] leading-[0.85] font-extrabold tracking-tight text-hero-ink">
            {dict.brand.name}
          </h1>
          <div className="anim-draw mt-5 h-px w-28 bg-accent" aria-hidden />
          <p className="anim-rise anim-rise-delay-2 mt-7 max-w-xl text-lg leading-8 text-hero-muted md:text-xl">
            {dict.hero.tagline}
          </p>
          <div className="anim-rise anim-rise-delay-3 mt-10 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-on-hero">
              {dict.hero.ctaPrimary}
            </a>
            <a href="#work" className="btn-ghost">
              {dict.hero.ctaSecondary}
            </a>
          </div>
          <p className="anim-rise anim-rise-delay-3 mt-8 text-sm text-hero-muted">
            {dict.brand.fullName}
          </p>
        </div>
      </section>

      <main className="relative z-10 flex-1">
        <section id="about" className="scroll-mt-24 border-b border-line/80">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[200px_1fr] md:px-8 md:py-28">
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              {dict.about.title}
            </h2>
            <div className="grid gap-6 leading-8 text-muted">
              {dict.about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-2xl text-[1.05rem]">
                  {paragraph}
                </p>
              ))}
              <dl className="mt-6 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
                {dict.about.skills.map((skill) => (
                  <div key={skill.group}>
                    <dt className="font-display text-sm font-semibold tracking-[0.16em] text-ink uppercase">
                      {skill.group}
                    </dt>
                    <dd className="mt-3 leading-7">{skill.items.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section
          id="work"
          className="scroll-mt-24 border-b border-line/80 bg-[linear-gradient(180deg,rgba(18,22,28,0.03),transparent_28%)]"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[200px_1fr] md:px-8 md:py-28">
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              {dict.work.title}
            </h2>
            <ul>
              {dict.work.projects.map((project, index) => (
                <li key={project.name}>
                  <a
                    href={project.href}
                    className="group grid gap-3 border-t border-line py-8 transition-colors first:border-t-0 first:pt-0 sm:grid-cols-[96px_1fr_auto] sm:items-baseline"
                  >
                    <span className="font-display text-sm tracking-wide text-muted">
                      {project.year}
                    </span>
                    <span>
                      <span className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent">
                        {project.name}
                      </span>
                      <span className="mt-2 block max-w-xl leading-7 text-muted">
                        {project.description}
                      </span>
                    </span>
                    <span className="hidden text-sm text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent sm:inline">
                      0{index + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" className="scroll-mt-24 border-b border-line/80">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[200px_1fr] md:px-8 md:py-28">
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              {dict.experience.title}
            </h2>
            <ol className="relative">
              {dict.experience.items.map((item) => (
                <li
                  key={item.period}
                  className="relative grid gap-4 border-l-2 border-accent/35 py-8 pl-8 first:pt-0 last:pb-0"
                >
                  <div className="grid gap-2">
                    <p className="font-display text-xs tracking-[0.18em] text-accent uppercase">
                      {item.period}
                    </p>
                    <p className="text-xl font-medium">
                      {item.role}
                      <span className="text-muted"> · {item.place}</span>
                    </p>
                    <p className="max-w-2xl leading-7 text-muted">{item.detail}</p>
                  </div>
                  <ul className="grid max-w-2xl gap-2.5">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex gap-3 text-[0.95rem] leading-7 text-muted">
                        <span className="mt-3 h-px w-4 shrink-0 bg-accent/70" aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="max-w-2xl text-sm leading-7 text-ink/80">
                    <span className="mr-2 text-muted">Stack</span>
                    {item.stack.join(" · ")}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="collaborate"
          className="relative scroll-mt-24 overflow-hidden border-b border-line/80"
        >
          <div className="absolute inset-y-0 right-0 hidden w-[42%] md:block" aria-hidden>
            <Image
              src="/work-texture.jpg"
              alt=""
              fill
              sizes="42vw"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/70 to-transparent" />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[200px_minmax(0,1fr)_0.7fr] md:px-8 md:py-28">
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              {dict.collaborate.title}
            </h2>
            <div className="grid max-w-xl gap-6">
              <p className="text-[1.05rem] leading-8 text-muted">{dict.collaborate.intro}</p>
              <ul className="grid gap-3 text-muted">
                {dict.collaborate.offers.map((item) => (
                  <li key={item} className="flex gap-3 leading-7">
                    <span className="mt-3 h-px w-5 shrink-0 bg-accent" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm leading-7 text-muted">{dict.collaborate.note}</p>
              <a
                href={`mailto:${dict.brand.email}`}
                className="w-fit font-display text-xl font-semibold tracking-tight text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {dict.brand.email}
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[200px_1fr] md:px-8 md:py-28">
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              {dict.contact.title}
            </h2>
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <p className="max-w-md text-[1.05rem] leading-8 text-muted">
                  {dict.contact.bodyBefore}{" "}
                  <a
                    href={`mailto:${dict.brand.email}`}
                    className="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {dict.brand.email}
                  </a>
                  {dict.contact.bodyAfter}
                </p>
                <div className="mt-8 flex flex-wrap gap-5 text-sm">
                  {dict.socials.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
                <p className="mt-8 text-sm text-muted">{dict.contact.hint}</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line/80 bg-ink text-hero-muted">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 md:px-8">
          <span className="font-display text-sm tracking-[0.18em] text-hero-ink">
            © {new Date().getFullYear()} {dict.brand.name}
          </span>
          <a href="#top" className="text-sm transition-colors hover:text-hero-ink">
            {dict.footer.backToTop}
          </a>
        </div>
      </footer>
    </div>
  );
}
