"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { SITE, WHATSAPP_URL } from "@/config";

/** Barre de navigation : ombre au défilement, menu repliable sur mobile. */
export function Nav({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav${open ? " open" : ""}${scrolled ? " scrolled" : ""}`} id="top">
      <div className="wrap nav-in" onClick={(e) => { if ((e.target as HTMLElement).closest(".links a")) setOpen(false); }}>
        {children}
        <button className="burger" aria-label="Ouvrir le menu" aria-controls="menu" aria-expanded={open}
                onClick={() => setOpen(!open)}><span /><span /></button>
      </div>
    </header>
  );
}

/** Étapes : la carte survolée prend la couleur bleue. */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  const [on, setOn] = useState(2);
  return (
    <ol className="steps">
      {items.map((s, i) => (
        <Reveal as="li" key={s.title} className={i === on ? "on" : ""} onMouseEnter={() => setOn(i)}>
          <span className="n">{String(i + 1).padStart(2, "0")}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

/** Apparition douce au défilement. */
export function Reveal({
  as = "div", className = "", children, onMouseEnter, id,
}: { as?: "div" | "li" | "article" | "section"; className?: string; children: ReactNode; onMouseEnter?: () => void; id?: string }) {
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
    <Tag ref={ref as never} id={id} onMouseEnter={onMouseEnter} className={`${className} reveal${inView ? " in" : ""}`.trim()}>
      {children}
    </Tag>
  );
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
      document.getElementById("commander")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }}>{children}</a>
  );
}

export function SoonNote() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(true);
    window.addEventListener("blue:soon", on);
    return () => window.removeEventListener("blue:soon", on);
  }, []);
  if (!show) return null;
  return <p className="soon">L&apos;application arrive bientôt sur les stores. En attendant, commandez sur WhatsApp{WHATSAPP_URL ? "" : " ou par téléphone"}.</p>;
}

export function Year() {
  const [y, setY] = useState<number | null>(null);
  useEffect(() => setY(new Date().getFullYear()), []);
  return <>{y ?? ""}</>;
}
