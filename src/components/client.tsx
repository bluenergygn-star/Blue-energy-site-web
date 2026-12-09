"use client";

import { CSSProperties, ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { SITE, WHATSAPP_URL } from "@/config";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Barre de navigation : barre de progression bleue en haut, ombre au défilement,
 * menu latéral sur mobile (Échap ou glissement vers la droite pour fermer).
 */
export function Nav({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("lock");
    return () => { document.removeEventListener("keydown", onKey); document.documentElement.classList.remove("lock"); };
  }, [open]);

  return (
    <header
      className={`nav${open ? " open" : ""}${scrolled ? " scrolled" : ""}`}
      id="top"
      onTouchStart={(e) => { touchX.current = open ? e.touches[0].clientX : null; }}
      onTouchEnd={(e) => {
        if (touchX.current !== null && e.changedTouches[0].clientX - touchX.current > 60) setOpen(false);
        touchX.current = null;
      }}
    >
      <span className="progress" ref={bar} aria-hidden="true" />
      <div className="wrap nav-in" onClick={(e) => { if ((e.target as HTMLElement).closest(".links a")) setOpen(false); }}>
        {children}
        <button className="burger" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-controls="menu" aria-expanded={open}
                onClick={() => setOpen(!open)}><span /><span /></button>
      </div>
      <div className="scrim" aria-hidden="true" onClick={() => setOpen(false)} />
    </header>
  );
}

/** Liens du menu : le surlignage bleu glisse vers la section affichée. */
export function NavLinks({ items, cta }: { items: { href: string; label: string }[]; cta?: { href: string; label: string; external?: boolean } }) {
  const ref = useRef<HTMLElement>(null);
  const lock = useRef(0);
  const [active, setActive] = useState<string | null>(null);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [ready, setReady] = useState(false);

  // Section affichée
  useEffect(() => {
    const ids = items.map((i) => i.href.slice(1));
    const on = () => {
      if (Date.now() < lock.current) return;
      let cur: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) cur = id;
      }
      setActive(cur);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [items]);

  // Position du surlignage
  const measure = useCallback(() => {
    const a = ref.current?.querySelector<HTMLElement>('a[aria-current="true"]');
    setBox(a ? { x: a.offsetLeft, y: a.offsetTop, w: a.offsetWidth, h: a.offsetHeight } : null);
  }, []);
  useIsoLayoutEffect(() => {
    measure();
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [active, measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const glide: CSSProperties = box
    ? { width: box.w, height: box.h, transform: `translate(${box.x}px, ${box.y}px)`, opacity: 1 }
    : { opacity: 0 };

  return (
    <nav className="links" id="menu" ref={ref} aria-label="Navigation principale">
      <span className={`glide${ready ? " ready" : ""}`} style={glide} aria-hidden="true" />
      {items.map((a) => (
        <a key={a.href} href={a.href} aria-current={active === a.href.slice(1) ? "true" : undefined}
           onClick={() => { setActive(a.href.slice(1)); lock.current = Date.now() + 900; }}>{a.label}</a>
      ))}
      {cta && (
        <a className="btn btn-primary drawer-cta" href={cta.href} {...(cta.external ? { target: "_blank", rel: "noopener" } : {})}>{cta.label}</a>
      )}
    </nav>
  );
}

/** Étapes : un surlignage bleu glisse vers l'étape survolée, puis défile tout seul. */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  const list = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(0);
  const [touched, setTouched] = useState(false);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  const measure = useCallback(() => {
    const li = list.current?.children[on + 1] as HTMLElement | undefined; // 0 = surlignage
    if (li) setBox({ x: li.offsetLeft, y: li.offsetTop, w: li.offsetWidth, h: li.offsetHeight });
  }, [on]);
  useIsoLayoutEffect(measure, [measure]);
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    if (touched || reducedMotion()) return;
    const t = setInterval(() => setOn((i) => (i + 1) % items.length), 3800);
    return () => clearInterval(t);
  }, [touched, items.length]);

  const pick = (i: number) => { setTouched(true); setOn(i); };
  return (
    <ol className="steps" ref={list}>
      <span className="steps-glide" aria-hidden="true"
            style={box ? { width: box.w, height: box.h, transform: `translate(${box.x}px, ${box.y}px)`, opacity: 1 } : undefined} />
      {items.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 90} className={i === on ? "on" : ""} onMouseEnter={() => pick(i)} onClick={() => pick(i)}>
          <span className="n">{String(i + 1).padStart(2, "0")}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

/** Apparition douce au défilement, avec un décalage optionnel (en ms) pour enchaîner les cartes. */
export function Reveal({
  as = "div", className = "", children, onMouseEnter, onClick, id, delay = 0,
}: {
  as?: "div" | "li" | "article" | "section"; className?: string; children: ReactNode;
  onMouseEnter?: () => void; onClick?: () => void; id?: string; delay?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Tag = as;
  return (
    <Tag ref={ref as never} id={id} onMouseEnter={onMouseEnter} onClick={onClick}
         style={delay ? ({ "--d": `${delay}ms` } as CSSProperties) : undefined}
         className={`${className} reveal${inView ? " in" : ""}`.trim()}>
      {children}
    </Tag>
  );
}

/** Nombre qui monte jusqu'à sa valeur quand il apparaît (valeur finale rendue côté serveur). */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !("IntersectionObserver" in window)) return;
    let raf = 0;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1100);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref} className="num">{String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")}</span>;
}

/** Questions : une seule réponse ouverte à la fois. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Reveal className="faq">
      {items.map((it, i) => (
        <details key={it.q} open={open === i}
                 onToggle={(e) => { const d = e.currentTarget; if (d.open) setOpen(i); else if (open === i) setOpen(null); }}>
          <summary>{it.q}</summary>
          <p>{it.a}</p>
        </details>
      ))}
    </Reveal>
  );
}

/** Boutons des stores : vers le store si publié, sinon message « bientôt ». */
export function StoreLink({ kind, className, children }: { kind: "ios" | "android" | "any"; className: string; children: ReactNode }) {
  const [url, setUrl] = useState<string>("");
  useEffect(() => {
    const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    setUrl(kind === "ios" ? SITE.appStoreUrl : kind === "android" ? SITE.playStoreUrl
      : ios ? SITE.appStoreUrl || SITE.playStoreUrl : SITE.playStoreUrl || SITE.appStoreUrl);
  }, [kind]);
  if (url) return <a className={className} href={url} target="_blank" rel="noopener">{children}</a>;
  return (
    <a className={className} href="#commander" onClick={(e) => {
      e.preventDefault();
      window.dispatchEvent(new Event("blue:soon"));
      document.getElementById("commander")?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
    }}>{children}</a>
  );
}

/** Petit message en bas de l'écran, qui disparaît tout seul. */
export function SoonNote() {
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    const on = () => { setShow(true); clearTimeout(timer.current); timer.current = setTimeout(() => setShow(false), 5000); };
    window.addEventListener("blue:soon", on);
    return () => { window.removeEventListener("blue:soon", on); clearTimeout(timer.current); };
  }, []);
  return (
    <div className={`toast${show ? " show" : ""}`} role="status" aria-live="polite">
      <i className="dot" aria-hidden="true" />
      <span>L&apos;application arrive bientôt sur les stores. En attendant, commandez sur WhatsApp{WHATSAPP_URL ? "" : " ou par téléphone"}.</span>
    </div>
  );
}

export function Year() {
  const [y, setY] = useState<number | null>(null);
  useEffect(() => setY(new Date().getFullYear()), []);
  return <>{y ?? ""}</>;
}
