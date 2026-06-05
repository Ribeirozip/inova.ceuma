import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/inova-logo.png";
import oxygeniLogo from "@/assets/logo-oxygeni.png";
import ceumaLogo from "@/assets/logo-ceuma.png";
import { SiteNav } from "@/components/SiteNav";
import { StickyCTA } from "@/components/StickyCTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InovaCeuma 2026 — Edital Interno de Inovação | Universidade Ceuma" },
      {
        name: "description",
        content:
          "Edital Interno nº 01/2026 da Universidade Ceuma. Submeta sua ideia, participe da imersão de 32h e concorra a R$ 6.000 em premiações.",
      },
      { property: "og:title", content: "InovaCeuma 2026 — Edital Interno" },
      { property: "og:description", content: "Inscrições abertas até 19/06/2026. Premiação total de R$ 6.000." },
    ],
  }),
  component: Landing,
});

const schedule = [
  { date: "01 a 19 jun 2026", item: "Campanha de divulgação" },
  { date: "19 jun 2026", item: "Encerramento das inscrições" },
  { date: "22 a 26 jun 2026", item: "Análise de ideias e perfis" },
  { date: "30 jun 2026", item: "Divulgação dos selecionados" },
  { date: "01 jul 2026", item: "Kickoff e formação de equipes" },
  { date: "Julho 2026", item: "8 encontros · 32h de imersão" },
  { date: "05 ago 2026", item: "Culminância · Pitch & Premiação" },
];

const prizes = [
  { place: "1º", value: "R$ 3.000", note: "Equipe vencedora" },
  { place: "2º", value: "R$ 2.000", note: "Segunda colocada" },
  { place: "3º", value: "R$ 1.000", note: "Terceira colocada" },
];

const modalities = [
  {
    tag: "Modalidade I",
    title: "Proponente de Ideia",
    desc: "Submeta uma ideia, produto ou serviço que otimize processos e gere valor para a Universidade Ceuma.",
    bullets: ["Ideia conceitual", "Produto (software, app, equipamento)", "Serviço ou novo fluxo"],
  },
  {
    tag: "Modalidade II",
    title: "Participante Individual",
    desc: "Atue como executor e colaborador em uma das 10 equipes selecionadas, aprendendo na prática.",
    bullets: ["40 vagas disponíveis", "Equipes multidisciplinares", "Certificado de 32h"],
  },
];

function Landing() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <StickyCTA />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div
          aria-hidden
          className="absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full blur-3xl opacity-30"
          style={{ background: "radial-gradient(circle, var(--accent-orange), transparent 60%)" }}
        />
        <div
          aria-hidden
          className="absolute top-40 -left-40 h-[420px] w-[420px] rounded-full blur-3xl opacity-40"
          style={{ background: "radial-gradient(circle, var(--brand-soft), transparent 60%)" }}
        />

        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-24 md:pt-28 md:pb-32 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <div className="flex flex-wrap gap-2 mb-8">
              {["INOVAÇÃO", "INTRAEMPREENDEDORISMO", "EDITAL 01/2026"].map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-medium tracking-[0.14em] px-3 py-1 rounded-full border border-primary/30 text-primary bg-primary/5"
                >
                  {t}
                </span>
              ))}
            </div>

            <p className="text-sm font-medium text-muted-foreground mb-4">
              INOVACEUMA · 2026
            </p>
            <h1 className="font-display font-semibold text-5xl md:text-7xl leading-[0.95] tracking-tight">
              O edital <br />
              <span className="text-gradient-brand">está aberto.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg text-muted-foreground leading-relaxed">
              A inovação começa com uma ideia. O Programa InovaCeuma 2026 seleciona
              <strong className="text-foreground"> 10 ideias</strong> e
              <strong className="text-foreground"> 40 participantes</strong> para uma jornada
              de 32 horas de imersão, com premiação total de
              <strong className="text-foreground"> R$ 6.000</strong>.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#inscricao"
                className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-sm font-medium shadow-[var(--shadow-glow)] hover:translate-y-[-1px] transition"
              >
                Inscreva-se agora →
              </a>
              <a
                href="#edital"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-medium hover:bg-secondary transition"
              >
                Ler o edital
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                ["R$ 6k", "em prêmios"],
                ["32h", "de imersão"],
                ["50", "selecionados"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-2xl md:text-3xl font-semibold text-foreground">{n}</dt>
                  <dd className="text-xs text-muted-foreground mt-1">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* HERO VISUAL */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              <div
                className="absolute inset-0 rounded-[2.5rem] rotate-3"
                style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-soft) 70%, var(--accent-orange))" }}
              />
              <div className="absolute inset-2 rounded-[2.2rem] bg-card border border-border flex items-center justify-center p-12 shadow-[var(--shadow-soft)]">
                <img src={logo} alt="InovaCeuma" className="w-full h-full object-contain drop-shadow-xl" />
              </div>
              <div className="absolute -bottom-5 -right-5 rounded-2xl bg-accent text-accent-foreground px-5 py-3 shadow-[var(--shadow-soft)]">
                <p className="text-[11px] uppercase tracking-wider opacity-80">Inscrições até</p>
                <p className="font-display font-semibold text-lg leading-tight">19 jun 2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="border-y border-border bg-[#edf5fa] scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-24 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-primary">SOBRE O EDITAL</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold leading-tight">
              Fomentar o intra­empreendedorismo na Universidade Ceuma.
            </h2>
          </div>
          <div className="md:col-span-8 grid sm:grid-cols-2 gap-6">
            {[
              {
                t: "Objetivo",
                d: "Selecionar, apoiar e premiar propostas inovadoras que tragam otimização de processos ou novas oportunidades para a Universidade Ceuma e seu ecossistema.",
              },
              {
                t: "Público-alvo",
                d: "Colaboradores administrativos, docentes e trabalhadores terceirizados. Vedada a participação de membros vinculados à Diretoria de Inovação e Tecnologia (DIT).",
              },
              {
                t: "Coordenação",
                d: "Programa conduzido pelo Oxygeni Hub em parceria com gestores, lideranças e especialistas em inovação do ecossistema Ceuma.",
              },
              {
                t: "Certificação",
                d: "Os participantes que concluírem ativamente a jornada recebem certificado oficial de 32 horas de imersão.",
              },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl bg-card border border-border p-6">
                <h3 className="font-display text-base font-semibold">{c.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREMIAÇÃO */}
      <section id="premiacao" className="relative overflow-hidden scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-primary">PREMIAÇÃO</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold leading-tight">
              R$ 6.000 em prêmios <br />
              <span className="text-muted-foreground">para as melhores soluções.</span>
            </h2>
            <p className="mt-5 text-muted-foreground max-w-xl">
              A Culminância ocorre em <strong className="text-foreground">05 de agosto de 2026</strong>.
              As 10 equipes apresentam um pitch de 3 minutos para a Banca Julgadora Final.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-5 items-stretch">
            {prizes.map((p, i) => {
              const orderClass = i === 0 ? "md:order-2" : i === 1 ? "md:order-1" : "md:order-3";
              const topBorder = i === 0
                ? "border-t-[3px] border-t-[#F9A926]"
                : i === 1
                  ? "border-t-[3px] border-t-[#74B4DA]"
                  : "border-t-[3px] border-t-[#012D72]";
              return (
                <div
                  key={p.place}
                  className={`relative rounded-3xl p-8 border ${topBorder} ${orderClass} ${
                    i === 0
                      ? "bg-primary text-primary-foreground border-primary shadow-[var(--shadow-glow)] md:scale-[1.04]"
                      : i === 1
                        ? "bg-[#f0f7fc] text-foreground border-[#74B4DA]/30"
                        : "bg-[#fef8f0] text-foreground border-[#F9A926]/30"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className={`font-display text-5xl font-semibold ${i === 0 ? "" : "text-gradient-brand"}`}>
                      {p.place}
                    </span>
                    {i === 0 && (
                      <span className="text-[10px] uppercase tracking-wider bg-accent text-accent-foreground px-2.5 py-1 rounded-full font-semibold">
                        Grande Prêmio
                      </span>
                    )}
                  </div>
                  <p className={`mt-10 font-display text-4xl font-semibold ${i === 0 ? "" : ""}`}>{p.value}</p>
                  <p className={`mt-2 text-sm ${i === 0 ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {p.note}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            * Pagamento em até 120 dias após a Culminância, conforme item 7 do edital.
          </p>
        </div>
      </section>

      {/* MODALIDADES */}
      <section id="modalidades" className="border-y border-border bg-[#faf6ee] scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-primary">MODALIDADES</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold leading-tight">
                Duas formas de participar.
              </h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              Escolha a modalidade que combina com seu perfil. As equipes finais são formadas no Kickoff de 01/07.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {modalities.map((m) => (
              <div key={m.title} className="group relative rounded-3xl bg-card border border-border p-8 hover:border-primary/50 transition">
                <span className="text-[10px] uppercase tracking-[0.16em] text-accent-foreground bg-accent/90 px-2.5 py-1 rounded-full font-semibold">
                  {m.tag}
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold">{m.title}</h3>
                <p className="mt-3 text-muted-foreground">{m.desc}</p>
                <ul className="mt-6 space-y-2.5">
                  {m.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://forms.cloud.microsoft/r/3aG8Zvyzuw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all"
                >
                  Inscrever nesta modalidade →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CRONOGRAMA */}
      <section id="cronograma" className="mx-auto max-w-7xl px-6 py-24 scroll-mt-24">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-primary">CRONOGRAMA</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold leading-tight">
              Datas que importam.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Da inscrição à culminância — cada etapa do programa em uma linha do tempo clara.
            </p>
          </div>
          <ol className="md:col-span-8 relative border-l border-border pl-8 space-y-7">
            {schedule.map((s, i) => (
              <li key={s.item} className="relative">
                <span className="absolute -left-[37px] top-1 h-3.5 w-3.5 rounded-full bg-primary ring-4 ring-background" />
                <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                  <span className="font-display text-sm font-semibold text-accent-foreground bg-accent/90 px-2.5 py-0.5 rounded-full">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-muted-foreground">{s.date}</span>
                </div>
                <p className="mt-1.5 font-display text-lg font-medium">{s.item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* EDITAL PDF */}
      <section id="edital" className="border-t border-border bg-[color:var(--brand-deep)] text-white scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[color:var(--brand-soft)]">DOCUMENTO OFICIAL</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold leading-tight">
                Edital Interno nº 01/2026
              </h2>
              <p className="mt-3 text-white/70 max-w-xl">
                Leia o documento completo abaixo ou baixe em PDF.
              </p>
            </div>
            <a
              href="/docs/edital-inovaceuma-2026.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition"
            >
              ↓ Baixar PDF
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/15 bg-white">
            <iframe
              src="/docs/edital-inovaceuma-2026.pdf#view=FitH"
              title="Edital InovaCeuma 2026"
              className="w-full h-[80vh]"
            />
          </div>
        </div>
      </section>

      {/* INSCRIÇÃO */}
      <section id="inscricao" className="relative overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">
          <p className="text-xs font-medium tracking-[0.14em] text-primary">INSCRIÇÕES ABERTAS</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold leading-[1.02] tracking-tight">
            Sua ideia pode mudar <br />
            <span className="text-gradient-brand">a Universidade Ceuma.</span>
          </h2>
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
            Inscrições gratuitas até 19 de junho de 2026. Escolha sua modalidade e participe.
          </p>
          <a
            href="https://forms.cloud.microsoft/r/3aG8Zvyzuw"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-4 text-sm font-medium shadow-[var(--shadow-glow)] hover:translate-y-[-1px] transition"
          >
            Inscreva-se agora →
          </a>
        </div>
      </section>

      {/* REALIZAÇÃO / PARCEIROS */}
      <section id="realizacao" className="border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-medium tracking-[0.14em] text-primary">REALIZAÇÃO & COORDENAÇÃO</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold leading-tight">
              Uma iniciativa que une academia e inovação.
            </h2>
            <p className="mt-4 text-muted-foreground">
              O InovaCeuma 2026 é uma realização da Universidade Ceuma com coordenação do Oxygeni Hub.
            </p>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <div className="rounded-3xl border border-border bg-card p-10 flex flex-col items-center text-center">
              <div className="h-28 flex items-center justify-center">
                <img src={ceumaLogo} alt="Universidade Ceuma" className="max-h-28 w-auto object-contain" />
              </div>
              <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Realização</p>
              <p className="mt-1 font-display font-semibold">Universidade Ceuma</p>
            </div>
            <div
              className="rounded-3xl p-10 flex flex-col items-center text-center border border-transparent"
              style={{ background: "linear-gradient(135deg, var(--brand-deep), var(--brand))" }}
            >
              <div className="h-28 flex items-center justify-center">
                <img src={oxygeniLogo} alt="Oxygeni Hub" className="max-h-28 w-auto object-contain" />
              </div>
              <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-white/70">Coordenação</p>
              <p className="mt-1 font-display font-semibold text-white">Oxygeni Hub</p>
            </div>
          </div>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img src={logo} alt="" className="h-7 w-auto" />
            <div className="text-xs text-muted-foreground leading-tight">
              <p className="font-display font-semibold text-foreground text-sm">InovaCeuma 2026</p>
              <p>Universidade Ceuma · São Luís — MA</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2026 Universidade Ceuma · Coordenação do Programa · Oxygeni Hub
          </p>
        </div>
      </footer>
    </div>
  );
}
