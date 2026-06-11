export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <a href="#top" className="font-serif text-xl font-semibold tracking-tight text-foreground">
          opsubi<span className="text-primary">.</span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm" aria-label="Footer">
          {[
            { href: "mailto:opsubj@gmail.com", label: "Email" },
            { href: "#work", label: "Work" },
            { href: "#videos", label: "Demos" },
            { href: "#contact", label: "Contact" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} opsubi
        </p>
      </div>
    </footer>
  )
}
