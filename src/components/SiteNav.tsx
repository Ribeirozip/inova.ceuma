import logo from "@/assets/inova-logo.png";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#premiacao", label: "Premiação" },
  { href: "#modalidades", label: "Modalidades" },
  { href: "#cronograma", label: "Cronograma" },
  { href: "#edital", label: "Edital (PDF)" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={logo} alt="InovaCeuma" className="h-8 w-auto" />
          <span className="font-display font-semibold text-[15px] tracking-tight text-foreground">
            Inova<span className="text-[color:var(--accent-orange)]">Ceuma</span>
            <span className="text-muted-foreground font-normal"> 2026</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#inscricao"
          className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium shadow-[var(--shadow-glow)] hover:opacity-95 transition"
        >
          Inscreva-se
          <span aria-hidden>→</span>
        </a>
      </div>
    </header>
  );
}
