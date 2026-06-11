'use client'

import React from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { projects } from "@/lib/portfolio-data"

// Separate main projects from additional ones
const mainProjects = projects.slice(0, 6) // First 6 projects
const additionalProjects = projects.slice(6) // Remaining projects

export function Work() {
  const [showAll, setShowAll] = React.useState(false)
  const displayedProjects = showAll ? projects : mainProjects

  return (
    <section id="work" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-primary">Selected work</p>
            <h2 className="mt-3 text-balance font-serif text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              Projects I&apos;m proud of
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-muted-foreground">
            A few recent builds spanning automation bots, scrapers, and browser extensions.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {displayedProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={`Preview of the ${project.title} project`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="mt-2 flex items-center gap-1.5 font-serif text-2xl font-semibold text-foreground">
                  {project.title}
                  <ArrowUpRight className="h-5 w-5 text-primary opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </h3>
                <p className="mt-2 flex-1 text-pretty leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Show all / Show less toggle */}
        {additionalProjects.length > 0 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-6 py-3 font-medium text-primary hover:bg-primary/10 transition-colors"
            >
              {showAll ? "Show less projects" : `Show all projects (${additionalProjects.length} more)`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
