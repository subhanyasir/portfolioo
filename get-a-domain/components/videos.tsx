import { PlayCircle } from "lucide-react"
import { videos } from "@/lib/portfolio-data"

export function Videos() {
  return (
    <section id="videos" className="bg-secondary/40 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">Demos</p>
          <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            See the automations in action
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Short walkthroughs of my bots, scrapers, and extensions doing the work — so you can see
            exactly what you&apos;re getting.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {videos.map((video) => (
            <figure
              key={video.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="relative aspect-video w-full bg-muted">
                {video.embedUrl ? (
                  <iframe
                    src={video.embedUrl}
                    title={video.title}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                    <PlayCircle className="h-12 w-12 text-primary" aria-hidden="true" />
                    <span className="text-sm">Video coming soon</span>
                  </div>
                )}
              </div>
              <figcaption className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground">{video.title}</h3>
                <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                  {video.description}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
