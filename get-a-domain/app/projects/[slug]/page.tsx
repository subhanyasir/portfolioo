'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import { ArrowLeft, ExternalLink, Copy, Check } from 'lucide-react'
import Link from 'next/link'
import { projects } from '@/lib/portfolio-data'

// Simple markdown parser
function renderMarkdown(text: string) {
  if (!text) return null

  const lines = text.split('\n')
  const elements = []
  let currentList = []
  let inCodeBlock = false
  let codeContent = ''

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    // Code blocks
    if (line.startsWith('```')) {
      if (inCodeBlock) {
        elements.push(
          <pre key={`code-${i}`} className="bg-background rounded-lg p-4 text-sm text-muted-foreground overflow-x-auto my-4">
            <code>{codeContent.trim()}</code>
          </pre>
        )
        codeContent = ''
        inCodeBlock = false
      } else {
        inCodeBlock = true
      }
      continue
    }

    if (inCodeBlock) {
      codeContent += line + '\n'
      continue
    }

    // Headers
    if (line.startsWith('# ')) {
      elements.push(
        <h1 key={`h1-${i}`} className="text-3xl font-bold text-foreground mt-8 mb-4">
          {line.replace('# ', '')}
        </h1>
      )
      continue
    }
    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={`h2-${i}`} className="text-2xl font-bold text-foreground mt-6 mb-3">
          {line.replace('## ', '')}
        </h2>
      )
      continue
    }
    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={`h3-${i}`} className="text-xl font-semibold text-foreground mt-4 mb-2">
          {line.replace('### ', '')}
        </h3>
      )
      continue
    }

    // Lists
    if (line.startsWith('- ')) {
      currentList.push(line.replace('- ', ''))
      continue
    }

    if (currentList.length > 0 && !line.startsWith('- ')) {
      elements.push(
        <ul key={`list-${i}`} className="list-disc list-inside space-y-1 my-4 text-muted-foreground">
          {currentList.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )
      currentList = []
    }

    // Paragraphs
    if (line.trim()) {
      let processedLine = line
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/`(.+?)`/g, '<code>$1</code>')

      elements.push(
        <p key={`p-${i}`} className="text-muted-foreground leading-relaxed my-4">
          <span dangerouslySetInnerHTML={{ __html: processedLine }} />
        </p>
      )
    }
  }

  if (currentList.length > 0) {
    elements.push(
      <ul key="final-list" className="list-disc list-inside space-y-1 my-4 text-muted-foreground">
        {currentList.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    )
  }

  return elements
}

export default function ProjectPage() {
  const params = useParams()
  const slug = params.slug as string
  const project = projects.find((p) => p.id === slug)
  const [copied, setCopied] = useState(false)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  if (!project) {
    return (
      <div className="min-h-screen bg-background px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-bold text-foreground">Project not found</h1>
          <Link href="/#work" className="mt-6 inline-flex items-center gap-2 text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>
        </div>
      </div>
    )
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 sticky top-0 z-40">
        <div className="mx-auto max-w-5xl px-6 py-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-6 py-12">
        {/* Title Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium uppercase tracking-widest text-primary">
              {project.category}
            </span>
            <span className="text-sm text-muted-foreground">{project.year}</span>
          </div>
          <h1 className="text-balance font-serif text-5xl font-semibold text-foreground mb-4">
            {project.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-6">
            {project.shortDescription || project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Featured Image with Gallery */}
        {(project.image || project.images) && (
          <div className="mb-12">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted border border-border mb-4">
              <Image
                src={project.images?.[activeImageIndex] || project.image || '/placeholder.svg'}
                alt={`${project.title} screenshot`}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Image Gallery */}
            {project.images && project.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {project.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative h-20 w-32 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      activeImageIndex === idx
                        ? 'border-primary'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Gallery ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Libraries & Installation */}
        <div className="grid gap-8 md:grid-cols-2 mb-12">
          {/* Libraries */}
          {project.libraries && project.libraries.length > 0 && (
            <div className="rounded-xl border border-border bg-card/50 p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Dependencies & Libraries
              </h3>
              <div className="space-y-2">
                {project.libraries.map((lib) => (
                  <div
                    key={lib}
                    className="flex items-center rounded-lg bg-background px-3 py-2"
                  >
                    <code className="text-sm text-primary font-mono break-all">{lib}</code>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Installation */}
          {project.installation && (
            <div className="rounded-xl border border-border bg-card/50 p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Quick Install
              </h3>
              <div className="relative">
                <pre className="bg-background rounded-lg p-4 text-sm text-muted-foreground overflow-x-auto max-h-48 font-mono">
                  <code>{project.installation}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard(project.installation)}
                  className="absolute top-2 right-2 inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs text-primary hover:bg-primary/20 transition-colors"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* README */}
        {project.readme && (
          <div className="mb-12">
            <div className="rounded-xl border border-border bg-card/50 p-8">
              {renderMarkdown(project.readme)}
            </div>
          </div>
        )}

        {/* Video Preview */}
        {project.videoUrl && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground mb-6">Demo Video</h2>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-background">
              <iframe
                src={project.videoUrl}
                title={`${project.title} demo video`}
                className="h-full w-full"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-4 mb-12">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <ExternalLink className="h-4 w-4" />
              View Project
            </a>
          )}
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 font-medium text-foreground hover:bg-card/80 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Work
          </Link>
        </div>
      </div>
    </div>
  )
}
