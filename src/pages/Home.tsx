import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Compass, Eye, Smartphone, Sparkles, Unlock, Zap } from "lucide-react";
import { QUOTES } from "../data/seed";
import { fmtMoney, usePageMeta, useStore } from "../store";
import { Btn, Eyebrow, LogoMark, Reveal, ScrambleText, SectionHead, useReducedMotion } from "../components/ui";
import { BookCard, BookCover, BookRow, PriceTag } from "../components/book";

/* ————— Composition flottante du hero ————— */

function HeroComposition() {
  const { books } = useStore();
  const featured = books.filter((b) => b.status === "published" && b.featured).slice(0, 3);
  const fallback = books.filter((b) => b.status === "published").slice(0, 3);
  const trio = featured.length >= 3 ? featured : fallback;

  if (trio.length === 0) {
    return (
      <div className="relative flex h-[440px] w-full items-center justify-center lg:h-[560px]" aria-hidden="true">
        <div className="animate-pulse-soft absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/12 blur-[90px] lg:h-[480px] lg:w-[480px]" />
        <div className="animate-spin-slower absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold-500/25 lg:h-[430px] lg:w-[430px]">
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold-400 shadow-[0_0_12px_rgba(216,168,91,0.9)]" />
        </div>
        <div className="animate-spin-slow-rev absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lagoon-500/20 lg:h-[320px] lg:w-[320px]">
          <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-lagoon-400 shadow-[0_0_10px_rgba(121,199,183,0.9)]" />
        </div>
        <div className="animate-float relative z-10 flex flex-col items-center gap-6 text-center">
          <LogoMark className="h-28 w-28 drop-shadow-[0_0_30px_rgba(216,168,91,0.35)]" />
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-mist">
            La collection s'écrit
            <span className="animate-blink text-gold-400">_</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[440px] w-full lg:h-[560px]" aria-hidden="true">
      {/* halos */}
      <div className="animate-pulse-soft absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/12 blur-[90px] lg:h-[480px] lg:w-[480px]" />
      {/* anneaux orbitaux */}
      <div className="animate-spin-slower absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold-500/25 lg:h-[430px] lg:w-[430px]">
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold-400 shadow-[0_0_12px_rgba(216,168,91,0.9)]" />
      </div>
      <div className="animate-spin-slow-rev absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lagoon-500/20 lg:h-[320px] lg:w-[320px]">
        <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-lagoon-400 shadow-[0_0_10px_rgba(121,199,183,0.9)]" />
      </div>
      {/* couvertures flottantes */}
      {trio.map((b, i) => {
        const pos = [
          "left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 w-[168px] lg:w-[210px]",
          "left-[2%] top-[6%] z-20 w-[128px] lg:w-[158px] lg:left-[4%]",
          "right-[0%] bottom-[4%] z-20 w-[128px] lg:w-[158px] lg:right-[6%]",
        ][i];
        const tilt = ["0deg", "-9deg", "8deg"][i];
        const anim = ["animate-float", "animate-float-slow", "animate-float-slower"][i];
        return (
          <div
            key={b.id}
            className={`absolute ${pos} ${anim}`}
            style={{ ["--tilt" as never]: tilt, animationDelay: `${i * 0.9}s` }}
          >
            <div className="shadow-book transition-transform duration-700 hover:scale-[1.04]" style={{ transform: `rotate(${tilt})` }}>
              <BookCover book={b} eager />
            </div>
          </div>
        );
      })}
      <Sparkles size={15} className="animate-pulse-soft absolute left-[12%] bottom-[16%] text-gold-400/70" />
      <Sparkles size={11} className="animate-pulse-soft absolute right-[14%] top-[12%] text-lagoon-400/70" style={{ animationDelay: "1.4s" } as never} />
    </div>
  );
}

/* ————— Citations ————— */

function QuotesSection() {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((v) => (v + 1) % QUOTES.length), 7000);
    return () => clearInterval(t);
  }, [reduced]);
  const q = QUOTES[i];
  return (
    <section className="relative overflow-hidden border-y border-ink-700/70 bg-ink-950/50 py-24 md:py-32">
      <div className="animate-pulse-soft absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/8 blur-[100px]" aria-hidden="true" />
      <svg className="absolute left-6 top-10 h-24 w-24 text-gold-500/15 md:left-16 md:h-40 md:w-40" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M10 8H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2.5c0 1.5-1 2.5-2.5 2.5v2c3 0 5-2 5-5.5V8zM20 8h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2.5c0 1.5-1 2.5-2.5 2.5v2c3 0 5-2 5-5.5V8z" />
      </svg>
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <Eyebrow>Transmission</Eyebrow>
        </Reveal>
        <div key={i} className="animate-fade-in mt-8" style={{ animationDuration: "0.9s" }}>
          <p className="font-display text-3xl font-medium leading-[1.2] text-cream md:text-[2.7rem]">
            {q.text}
          </p>
          <p className="mt-8 font-mono text-[0.7rem] uppercase tracking-[0.28em] text-gold-400">{q.author}</p>
          <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">{q.role}</p>
        </div>
        <div className="mt-10 flex items-center justify-center gap-2.5">
          {QUOTES.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Citation ${k + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                k === i ? "w-8 bg-gold-400" : "w-1.5 bg-ink-500 hover:bg-gold-600/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————— Page ————— */

export default function Home() {
  const { books, categories, settings } = useStore();
  usePageMeta(
    "Livre Delivre — La connaissance mérite d'être accessible",
    "Bibliothèque numérique d'ouvrages sélectionnés pour apprendre, comprendre, réfléchir et évoluer, à des tarifs volontairement accessibles."
  );

  const published = useMemo(() => books.filter((b) => b.status === "published"), [books]);
  const featured = useMemo(() => published.filter((b) => b.featured).slice(0, 4), [published]);
  const nouveautes = useMemo(
    () => [...published].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 4),
    [published]
  );
  const top = useMemo(() => [...published].sort((a, b) => b.views - a.views).slice(0, 5), [published]);
  const heroBook = featured[0] ?? published[0];

  return (
    <>
      {/* ————— HERO ————— */}
      <section className="relative overflow-hidden">
        <svg
          className="pointer-events-none absolute -left-40 top-24 h-[520px] w-[520px] opacity-[0.1]"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          {[92, 74, 56, 38].map((r, k) => (
            <circle key={r} cx="100" cy="100" r={r} stroke={k % 2 ? "#79c7b7" : "#d8a85b"} strokeWidth="0.5" strokeDasharray={k === 1 ? "2 7" : undefined} />
          ))}
        </svg>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-32 sm:px-8 md:pt-40 lg:grid-cols-12 lg:gap-6 lg:pb-24">
          <div className="relative z-10 lg:col-span-7">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-[0.66rem] uppercase tracking-[0.3em] text-lagoon-400">
                <span className="h-px w-8 bg-lagoon-500/70" />
                <ScrambleText text="Bibliothèque numérique · Accès facilité" />
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="font-display mt-7 text-[3.1rem] font-medium leading-[1.02] text-cream sm:text-6xl lg:text-[4.6rem]">
                <span className="mline"><span style={{ ["--d" as never]: "150ms" }}>La connaissance</span></span>
                <span className="mline"><span style={{ ["--d" as never]: "300ms" }}>mérite d'être</span></span>
                <span className="mline">
                  <span style={{ ["--d" as never]: "450ms" }} className="italic text-gold-300">
                    accessible.
                  </span>
                </span>
              </h1>
            </Reveal>
            <Reveal delay={340}>
              <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-mist">
                Découvrez une collection d'ouvrages numériques accessibles, sélectionnés pour{" "}
                <strong className="font-medium text-cream">apprendre</strong>,{" "}
                <strong className="font-medium text-cream">comprendre</strong>,{" "}
                <strong className="font-medium text-cream">réfléchir</strong> et{" "}
                <strong className="font-medium text-cream">évoluer</strong>.
              </p>
            </Reveal>
            <Reveal delay={460}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Btn to="/catalogue" arrow>
                  Explorer les livres
                </Btn>
                <Btn to="/a-propos" variant="ghost">
                  Découvrir Livre Delivre
                </Btn>
              </div>
            </Reveal>
            <Reveal delay={560}>
              <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-ink-700/80 pt-6">
                {[
                  [`${published.length}`, "ouvrages disponibles"],
                  [`${categories.length}`, "catégories du savoir"],
                  [fmtMoney(settings.defaultPrice, settings.currency), "tarif de référence"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <dt className="sr-only">{l}</dt>
                    <dd className="font-display text-2xl font-semibold text-gold-300">{n}</dd>
                    <dd className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-dim">{l}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <div className="relative lg:col-span-5">
            <Reveal delay={300} className="hidden lg:block">
              <HeroComposition />
            </Reveal>
            <Reveal delay={300} className="lg:hidden">
              {published.length === 0 ? (
                <div className="flex flex-col items-center gap-5 px-2 py-10 text-center">
                  <LogoMark className="h-24 w-24 drop-shadow-[0_0_26px_rgba(216,168,91,0.35)]" />
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-mist">
                    La collection s'écrit<span className="animate-blink text-gold-400">_</span>
                  </p>
                </div>
              ) : (
                <div className="flex items-end justify-center gap-4 px-2 py-6">
                  {(heroBook ? [heroBook, ...published.filter((b) => b.id !== heroBook.id).slice(0, 2)] : published.slice(0, 3)).map((b, i) => (
                    <div key={b.id} className={`w-[30%] max-w-[150px] ${i === 1 ? "-translate-y-4" : ""} ${i === 0 ? "rotate-[-5deg]" : i === 2 ? "rotate-[5deg]" : ""}`}>
                      <Link to={`/livres/${b.slug}`} className="block shadow-book">
                        <BookCover book={b} eager />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </Reveal>
          </div>
        </div>
        <div className="hairline-gold mx-auto max-w-7xl px-8" />
      </section>

      {/* ————— PHILOSOPHIE ————— */}
      <section className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <Eyebrow>Notre philosophie</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-display mt-5 text-4xl font-medium leading-[1.05] text-cream md:text-[3.4rem]">
                Plus qu'une <em className="italic text-gold-300">bibliothèque</em> numérique.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="dropcap mt-8 text-[0.98rem] leading-[1.85] text-mist">
                Livre Delivre est né d'une idée simple : faciliter l'accès aux ouvrages qui peuvent nous apprendre quelque chose, changer notre manière de penser ou simplement nourrir notre curiosité. La plateforme privilégie volontairement des tarifs accessibles afin que le prix soit, le moins possible, un obstacle à la découverte.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <p className="mt-5 text-[0.98rem] leading-[1.85] text-mist">
                Ici, pas de vente agressive : une sélection exigeante, des textes qui traversent le temps, et la conviction qu'une idée juste, transmise au bon moment, peut changer une trajectoire.
              </p>
            </Reveal>
          </div>
          <div className="space-y-5">
            {[
              ["01", "Accessibilité", "Un tarif volontairement réduit, identique pour presque tous les ouvrages, afin que la question du prix ne se pose plus au moment d'apprendre."],
              ["02", "Transmission", "Chaque ouvrage est choisi pour ce qu'il transmet : une méthode, une vision, une discipline de pensée. La culture n'a de valeur que partagée."],
              ["03", "Découverte", "Naviguer dans la bibliothèque comme dans une exposition : se laisser surprendre par un auteur, une époque, une idée que l'on ne cherchait pas."],
            ].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 120}>
                <div className="group relative border border-ink-700 bg-ink-850/50 p-7 transition-all duration-500 hover:border-gold-600/50 hover:bg-ink-800/70 md:p-9">
                  <span className="font-display absolute right-6 top-5 text-5xl font-medium text-ink-600 transition-colors duration-500 group-hover:text-gold-500/50">
                    {n}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-cream md:text-3xl">{t}</h3>
                  <p className="mt-3 max-w-md text-[0.92rem] leading-relaxed text-mist">{d}</p>
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-gold-500 to-lagoon-500 transition-all duration-700 group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ————— SÉLECTION DU MOMENT ————— */}
      {published.length > 0 && (
      <>
      <section className="relative border-y border-ink-700/70 bg-ink-950/40 py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Sélection du moment"
            title={<>Des œuvres choisies, <em className="italic text-gold-300">pas empilées</em>.</>}
            sub="Une poignée d'ouvrages que nous relisons, que nous offrons, que nous recommandons les yeux fermés."
            right={
              <Link to="/catalogue" className="group inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-gold-400 transition-colors hover:text-gold-300">
                Voir tout le catalogue
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((b, i) => (
              <Reveal key={b.id} delay={i * 90}>
                <BookCard book={b} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ————— SPOTLIGHT ————— */}
      {heroBook && (
        <section className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="order-2 lg:order-1 lg:col-span-5">
              <div className="relative mx-auto w-56 md:w-72">
                <div className="animate-pulse-soft absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/10 blur-[70px]" aria-hidden="true" />
                <div className="animate-spin-slower absolute left-1/2 top-1/2 h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold-500/30" aria-hidden="true" />
                <Link to={`/livres/${heroBook.slug}`} className="relative block">
                  <div className="shadow-book transition-transform duration-700 hover:rotate-[1.5deg] hover:scale-[1.03]">
                    <BookCover book={heroBook} eager />
                  </div>
                </Link>
              </div>
            </Reveal>
            <div className="order-1 lg:order-2 lg:col-span-7">
              <Reveal>
                <Eyebrow>À la une</Eyebrow>
              </Reveal>
              <Reveal delay={90}>
                <h2 className="font-display mt-4 text-4xl font-medium leading-[1.05] text-cream md:text-6xl">{heroBook.title}</h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-lagoon-400">{heroBook.author}</p>
              </Reveal>
              <Reveal delay={220}>
                <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-mist">{heroBook.shortDescription}</p>
              </Reveal>
              <Reveal delay={290}>
                <div className="mt-7 flex flex-wrap items-center gap-6">
                  <PriceTag book={heroBook} size="lg" />
                  <span className="hidden items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-dim sm:flex">
                    <Eye size={13} className="text-gold-500/70" /> {new Intl.NumberFormat("fr-FR").format(heroBook.views)} lectures
                  </span>
                </div>
              </Reveal>
              <Reveal delay={360}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Btn to={`/livres/${heroBook.slug}`} arrow>
                    Accéder au livre
                  </Btn>
                  <Btn to="/catalogue" variant="line">
                    Parcourir le catalogue
                  </Btn>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* ————— NOUVEAUTÉS ————— */}
      <section className="relative border-y border-ink-700/70 bg-ink-950/40 py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Nouveaux ouvrages"
            title={<>La bibliothèque <em className="italic text-gold-300">s'enrichit</em>.</>}
            sub="Chaque nouvel ouvrage publié apparaît ici automatiquement — les dernières entrées de la collection."
            right={
              <Link to="/catalogue?tri=recents" className="group inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-lagoon-400 transition-colors hover:text-lagoon-300">
                Toutes les nouveautés
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {nouveautes.map((b, i) => (
              <Reveal key={b.id} delay={i * 90}>
                <div className="relative">
                  <span className="absolute -top-2.5 left-4 z-10 rounded-full border border-lagoon-500/50 bg-ink-950 px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-lagoon-300">
                    Nouveau
                  </span>
                  <BookCard book={b} index={i} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ————— LES PLUS CONSULTÉS ————— */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-28">
        <SectionHead
          eyebrow="Les plus consultés"
          title={<>Ce que les lecteurs <em className="italic text-gold-300">ouvrent en premier</em>.</>}
          sub="Un classement vivant, mis à jour à chaque consultation — la curiosité collective comme boussole."
        />
        <div className="space-y-3">
          {top.map((b, i) => (
            <Reveal key={b.id} delay={i * 70}>
              <BookRow book={b} rank={i + 1} />
            </Reveal>
          ))}
        </div>
      </section>
      </>
      )}

      {/* ————— COLLECTION EN PRÉPARATION (catalogue vide) ————— */}
      {published.length === 0 && (
        <section className="relative border-y border-ink-700/70 bg-ink-950/40 py-24 md:py-28">
          <div className="animate-pulse-soft absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/8 blur-[100px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
            <Reveal>
              <span className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-gold-500/40">
                <LogoMark className="h-11 w-11" />
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-display mt-8 text-4xl font-medium leading-[1.08] text-cream md:text-5xl">
                La collection <em className="italic text-gold-300">s'écrit</em> en ce moment.
              </h2>
            </Reveal>
            <Reveal delay={190}>
              <p className="mx-auto mt-6 max-w-xl text-[0.98rem] leading-relaxed text-mist">
                Les premiers ouvrages rejoignent la bibliothèque très bientôt. Chaque publication apparaîtra
                automatiquement dans la sélection, les nouveautés et les ouvrages les plus consultés.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Btn to="/contact" arrow>Être informé des premières publications</Btn>
                <Btn to="/a-propos" variant="line">Découvrir la vision</Btn>
              </div>
            </Reveal>
            <Reveal delay={360}>
              <p className="mt-8 font-mono text-[0.62rem] uppercase tracking-[0.24em] text-dim">
                Des ouvrages accessibles · dès {fmtMoney(settings.defaultPrice, settings.currency)}
              </p>
            </Reveal>
          </div>
        </section>
      )}

      <QuotesSection />

      {/* ————— POURQUOI ————— */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-28">
        <SectionHead
          eyebrow="Pourquoi Livre Delivre ?"
          title={<>Une autre manière d'entrer <em className="italic text-gold-300">en lecture</em>.</>}
        />
        <div className="grid gap-5 md:grid-cols-12">
          {[
            { icon: Unlock, t: "Accessible", d: "Des ouvrages proposés volontairement à des tarifs réduits, pour que le savoir circule.", span: "md:col-span-7" },
            { icon: Zap, t: "Simple", d: "Quelques clics suffisent pour accéder à votre prochaine lecture.", span: "md:col-span-5" },
            { icon: Smartphone, t: "Digital", d: "Lisez depuis votre téléphone, votre tablette ou votre ordinateur.", span: "md:col-span-5" },
            { icon: Compass, t: "Découvrir", d: "Une bibliothèque pensée pour apprendre et nourrir votre curiosité, catégorie après catégorie.", span: "md:col-span-7" },
          ].map(({ icon: Icon, t, d, span }, i) => (
            <Reveal key={t} delay={i * 100} className={span}>
              <div className="group relative h-full overflow-hidden border border-ink-700 bg-ink-850/50 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold-600/50 hover:shadow-[0_20px_60px_-24px_rgba(216,168,91,0.3)] md:p-10">
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gold-500/8 blur-2xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-0" aria-hidden="true" />
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/40 text-gold-400 transition-all duration-500 group-hover:border-gold-400 group-hover:bg-gold-500/10 group-hover:shadow-[0_0_24px_rgba(216,168,91,0.3)]">
                  <Icon size={20} />
                </span>
                <h3 className="font-display mt-6 text-3xl font-semibold text-cream">{t}</h3>
                <p className="mt-3 max-w-md text-[0.92rem] leading-relaxed text-mist">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ————— CTA FINAL ————— */}
      <section className="relative">
        <div className="animate-shimmer mx-auto h-px max-w-7xl" style={{ background: "linear-gradient(90deg, transparent, rgba(216,168,91,0.65), transparent)", backgroundSize: "200% 100%" }} />
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center md:py-24">
          <Reveal>
            <h2 className="font-display max-w-2xl text-4xl font-medium leading-[1.08] text-cream md:text-5xl">
              Accédez à votre <em className="italic text-gold-300">prochaine lecture</em>.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <div className="flex flex-col items-start gap-3">
              <Btn to="/catalogue" arrow>
                Explorer les livres
              </Btn>
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-dim">
                Ouvrages dès {fmtMoney(settings.defaultPrice, settings.currency)} · certains gratuits
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
