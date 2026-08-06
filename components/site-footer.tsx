import { Logo } from "./logo"

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-2 font-mono text-sm">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-accent text-accent-foreground">
            <Logo className="h-3.5 w-3.5" />
          </span>
          Drew Elias
        </div>
        <p className="text-sm text-muted">Websites that work like automated employees.</p>
        <p className="text-sm text-muted">© {new Date().getFullYear()} Drew Elias</p>
      </div>
    </footer>
  )
}
