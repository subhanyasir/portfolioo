import { Button } from "@/components/ui/button"
import { ArrowDownRight, Sparkle } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground">
          <Sparkle className="h-4 w-4 text-primary" aria-hidden="true" />
          Available for automation projects
        </div>

        <h1 className="mt-8 max-w-4xl text-balance font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-7xl">
          AI automation that puts your business on{" "}
          <span className="text-primary">autopilot</span>.
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          I&apos;m opsubi — an automation &amp; AI specialist. I build n8n workflows, AI agents and
          chatbots, scrapers, and bots that connect your tools, cut manual work, and run 24/7.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button render={<a href="#work" />} nativeButton={false} size="lg" className="rounded-full">
            View my work
            <ArrowDownRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Button>
          <Button render={<a href="#contact" />} nativeButton={false} size="lg" variant="outline" className="rounded-full bg-transparent">
            Start a project
          </Button>
        </div>

        <dl className="mt-16 grid max-w-2xl grid-cols-2 gap-8 sm:grid-cols-3">
          {[
            { value: "6+", label: "Years experience" },
            { value: "100+", label: "Orders completed" },
            { value: "4.9", label: "Average rating" },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="font-serif text-3xl font-semibold text-foreground md:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
