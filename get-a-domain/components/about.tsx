import Image from "next/image"

export function About() {
  return (
    <section id="about" className="px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 -z-10 rounded-3xl bg-accent" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
            <Image
              src="/avatar.png"
              alt="Portrait of opsubi"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 384px"
            />
          </div>
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">About me</p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Automation built around your exact needs
          </h2>
          <div className="mt-6 space-y-4 text-pretty leading-relaxed text-muted-foreground">
            <p>
              I&apos;m opsubi, with over 6 years of solid experience writing automation scripts and
              building workflows. I&apos;ve helped micro and macro businesses automate their
              processes and sales funnels using n8n, Zapier, and Make.
            </p>
            <p>
              I build AI-powered automations, AI agents, voice agents, and chatbots using OpenAI and
              Claude — integrating webhooks, APIs, and custom apps. I&apos;ve also shipped several
              MVPs with tools like Lovable and Cursor, backed by Supabase.
            </p>
            <p>
              What you can expect: clear communication, clean and organized workflow structure, fast
              delivery, and a solution built around your exact requirements.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {["n8n", "Zapier", "Make", "Python", "OpenAI", "Claude", "Playwright", "Supabase"].map((tool) => (
              <span key={tool} className="text-foreground">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
