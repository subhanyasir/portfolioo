import { services } from "@/lib/portfolio-data"

export function Services() {
  return (
    <section id="services" className="bg-secondary/40 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">Services</p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            How I can help
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Whether you need a full automation system or a focused workflow build, I tailor the work
            to fit your exact requirements.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="rounded-2xl border border-border bg-card p-8 transition-colors hover:border-primary/40"
            >
              <span className="font-serif text-2xl font-semibold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
