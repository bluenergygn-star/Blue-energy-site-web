import Image from "next/image";
import { HeroArt } from "@/components/HeroArt";
import { CountUp, Faq, Nav, NavLinks, Reveal, SoonNote, Steps, StoreLink, Year } from "@/components/client";
import { displayPhone, SITE, WHATSAPP_URL } from "@/config";
import { gnf, loadPrices, loadSites } from "@/lib/data";

// La page est régénérée toutes les 5 minutes : prix et stock à jour.
export const revalidate = 300;

const STEPS = [
  { title: "Vous commandez", text: "Dans l'application, ou sur WhatsApp et par téléphone si vous préférez." },
  { title: "Un livreur est affecté", text: "Vous voyez son nom, l'heure d'arrivée estimée, et vous pouvez lui écrire." },
  { title: "Pesée et contrôle", text: "À votre porte, devant vous. Aucune livraison n'est clôturée sans pesée." },
  { title: "Vous confirmez", text: "Scannez le QR de la collerette : la bouteille est bien la vôtre. Reçu envoyé." },
];

const FAQ = [
  { q: "Comment savoir que ma bouteille est bien pleine ?", a: "Le livreur la pèse devant vous. L'application refuse de terminer la livraison sans pesée, et le poids constaté figure sur votre reçu." },
  { q: "Puis-je commander sans l'application ?", a: "Oui, par WhatsApp ou par téléphone. Votre commande arrive au même endroit et apparaît dans votre historique si vous installez l'application plus tard." },
  { q: "Comment payer ?", a: "Orange Money, MTN MoMo ou espèces à la livraison. Avec le portefeuille gaz, vous pouvez aussi mettre de côté petit à petit." },
  { q: "Et si j'ai un problème à la livraison ?", a: "Signalez-le dans l'application, avec une photo si besoin : poids, collerette, bouteille abîmée ou retard. Le service client vous répond." },
  { q: "Quelles zones livrez-vous ?", a: "Conakry, à partir de nos dépôts et points relais. Indiquez un repère (mosquée, pharmacie, couleur du portail) : le livreur enregistre votre adresse à la première livraison." },
];

const NAV_ITEMS = [
  { href: "#etapes", label: "Comment ça marche" },
  { href: "#application", label: "Application" },
  { href: "#depots", label: "Dépôts" },
  { href: "#prix", label: "Prix" },
  { href: "#questions", label: "Questions" },
];

const ext = { target: "_blank", rel: "noopener" } as const;

function Icon({ d, children }: { d?: string; children?: React.ReactNode }) {
  return <svg viewBox="0 0 24 24">{d ? <path d={d} /> : children}</svg>;
}

export default async function Home() {
  const [prices, sites] = await Promise.all([loadPrices(), loadSites()]);
  const wa = displayPhone(SITE.whatsapp);
  const hasSocial = SITE.facebook || SITE.instagram || SITE.tiktok;

  return (
    <>
      <Nav>
        <a href="#top" className="brand" aria-label="blue energy, accueil">
          <span className="sym" aria-hidden="true" /><b>blue energy</b>
        </a>
        <NavLinks items={NAV_ITEMS} cta={WHATSAPP_URL ? { href: WHATSAPP_URL, label: "Commander", external: true } : { href: "#commander", label: "Commander" }} />
        {WHATSAPP_URL
          ? <a className="btn btn-primary nav-cta" href={WHATSAPP_URL} {...ext}>Commander</a>
          : <a className="btn btn-primary nav-cta" href="#commander">Commander</a>}
      </Nav>

      <main>
        <div className="aurora" aria-hidden="true" />
        {/* Accueil */}
        <section className="hero wrap">
          <div className="hero-text">
            <span className="pill"><i className="dot" />Livraison de gaz domestique à Conakry</span>
            <h1>Votre gaz,<br />livré à<br /><em>votre porte</em></h1>
            <p className="lead">Bouteilles de 6 kg et 12,5 kg pesées devant vous, détendeur contrôlé à chaque passage. Commandez en trois touches.</p>
            <div className="stores">
              <StoreLink kind="ios" className="store">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-2-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5 1.2-.1 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4 1-1.4 1.3-2.7 1.4-2.8-.1 0-2.5-1-2.5-4.1zM14 5.2c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z" /></svg>
                <span><small>Télécharger sur</small>App Store</span>
              </StoreLink>
              <StoreLink kind="android" className="store">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4d8cf5" d="M3.6 2.3 13.3 12l-9.7 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z" /><path fill="#9ec0ff" d="M16.6 8.7 13.3 12 3.6 2.3c.1 0 .3-.1.4-.1.3 0 .5.1.7.2l11.9 6.3z" /><path fill="#2e6fe0" d="M16.6 15.3 4.7 21.6c-.2.1-.4.2-.7.2-.1 0-.3 0-.4-.1l9.7-9.7 3.3 3.3z" /><path fill="#cfe0ff" d="m20.4 12.8-3.8 2.5-3.3-3.3 3.3-3.3 3.8 2.5c.4.3.6.6.6 1s-.2.7-.6.6z" /></svg>
                <span><small>Disponible sur</small>Google Play</span>
              </StoreLink>
            </div>
            {WHATSAPP_URL && (
              <p className="whatsapp-line">
                <span className="wa-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg></span>
                <span>Pas d&apos;application ? Commandez sur WhatsApp au <a href={WHATSAPP_URL} {...ext}>{wa}</a></span>
              </p>
            )}
          </div>
          <div className="hero-art" aria-hidden="true"><HeroArt /></div>
        </section>

        {/* Promesse */}
        <section className="wrap promise">
          <Reveal as="article" className="card" delay={0}>
            <span className="ic"><Icon><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></Icon></span>
            <h3>Livré.</h3>
            <p>Chez vous, à l&apos;heure annoncée, par un livreur en tenue bleue avec un badge nominatif.</p>
          </Reveal>
          <Reveal as="article" className="card" delay={100}>
            <span className="ic"><Icon><path d="M12 3v18M5 21h14M5 6h14" /><path d="m5 6-3 7a3 3 0 0 0 6 0zM19 6l-3 7a3 3 0 0 0 6 0z" /></Icon></span>
            <h3>Pesé.</h3>
            <p>La bouteille est pesée devant vous. Le poids constaté figure sur votre reçu numérique.</p>
          </Reveal>
          <Reveal as="article" className="card" delay={200}>
            <span className="ic"><Icon><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z" /><path d="m9 12 2 2 4-4" /></Icon></span>
            <h3>Sécurisé.</h3>
            <p>Détendeur, tuyau et joint contrôlés gratuitement à chaque passage.</p>
          </Reveal>
        </section>

        {/* Étapes */}
        <section className="band" id="etapes">
          <div className="wrap">
            <p className="eyebrow">Comment ça marche</p>
            <h2>Du message à la bouteille<br />pesée, en quatre étapes</h2>
            <Steps items={STEPS} />
          </div>
        </section>

        {/* Application */}
        <section className="wrap app" id="application">
          <Reveal className="app-phones">
            <div className="halo" />
            <Image className="ph ph-l" src="/img/app-suivi.webp" alt="Écran de suivi de commande" width={570} height={1170} />
            <Image className="ph ph-c" src="/img/app-accueil.webp" alt="Écran d'accueil de l'application" width={570} height={1170} priority={false} />
            <Image className="ph ph-r" src="/img/app-confirmer.webp" alt="Confirmation de livraison par scan du QR" width={570} height={1170} />
          </Reveal>
          <Reveal className="app-text">
            <p className="eyebrow">L&apos;application blue energy</p>
            <h2>Tout votre gaz dans une seule application</h2>
            <p className="lead">Sur Android et iPhone. Elle fonctionne même avec une connexion faible : votre commande part dès que le réseau revient.</p>
            <ul className="features">
              <li><span className="fi"><Icon><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Icon></span>
                <div><h3>Suivi en direct</h3><p>Reçue, préparée, en route, livrée : vous savez où en est votre bouteille.</p></div></li>
              <li><span className="fi"><Icon><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3 10h18M16 14.5h2" /></Icon></span>
                <div><h3>Portefeuille gaz</h3><p>Versez quand vous pouvez par Orange Money ou MoMo. Le solde s&apos;accumule jusqu&apos;à la prochaine recharge.</p></div></li>
              <li><span className="fi"><Icon d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5z" /></span>
                <div><h3>Chat et signalement</h3><p>Écrivez au service client ou à votre livreur. Un souci ? Signalez-le avec une photo.</p></div></li>
            </ul>
          </Reveal>
        </section>

        {/* Dépôts */}
        <section className="wrap" id="depots">
          <Reveal className="depots">
            <div className="depots-text">
              <p className="eyebrow light">Dépôts et points relais</p>
              <h2>Un dépôt blue energy près de chez vous</h2>
              <p className="lead">Trouvez le plus proche sur la carte, voyez son stock de 6 kg et 12,5 kg et ses horaires avant de vous déplacer. Partout, le même prix homologué, affiché.</p>
              <ul className="depot-list">
                {sites
                  ? sites.map((s) => (
                      <li className="depot-chip" key={s.name}>
                        <span>{s.name}</span>
                        {!s.is_open
                          ? <span className="st">fermé</span>
                          : <>
                              <span className={`st ${s.full_6 > 0 ? "ok" : "no"}`} title={s.full_6 > 0 ? "En stock" : "Rupture"}>6 kg</span>
                              <span className={`st ${s.full_12 > 0 ? "ok" : "no"}`} title={s.full_12 > 0 ? "En stock" : "Rupture"}>12,5 kg</span>
                            </>}
                      </li>
                    ))
                  : ["Dépôt Kipé", "Relais Taouyah", "Dépôt Kaloum"].map((n) => <li className="depot-chip" key={n}>{n}</li>)}
              </ul>
              <p className="depot-note">{sites ? "Stock en direct, mis à jour toutes les 5 minutes. Vert : en stock, rouge : rupture." : ""}</p>
              <StoreLink kind="any" className="btn btn-white">Voir les dépôts dans l&apos;application</StoreLink>
            </div>
            <Image className="depots-phone" src="/img/app-depots.webp" alt="Carte des dépôts dans l'application" width={570} height={1170} />
          </Reveal>
        </section>

        {/* Prix */}
        <section className="wrap" id="prix">
          <p className="eyebrow">Prix</p>
          <h2>Le prix homologué, sans<br />surprise</h2>
          <div className="prices">
            <Reveal as="article" className="price">
              <header><h3>6 kg</h3><span className="tag">Petit foyer</span></header>
              <p className="amount"><b><CountUp value={prices.kg6.refill_price} /></b> <small>GNF</small></p>
              <ul><li>Pesée devant vous</li><li>Contrôle du détendeur offert</li><li>Reçu numérique</li></ul>
            </Reveal>
            <Reveal as="article" className="price dark" delay={100}>
              <header><h3>12,5 kg</h3><span className="tag solid">Le plus choisi</span></header>
              <p className="amount"><b><CountUp value={prices.kg12.refill_price} /></b> <small>GNF</small></p>
              <ul><li>Pesée devant vous</li><li>Contrôle du détendeur offert</li><li>Paiement Orange Money, MoMo ou espèces</li></ul>
            </Reveal>
            <Reveal as="article" className="price alert" delay={200}>
              <span className="ic red"><Icon d="M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.6 6.6l1.4-2.3 4.5 1.8V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" /></span>
              <h3>Fuite de gaz ?</h3>
              {SITE.emergencyPhone
                ? <p>Appelez le <a href={`tel:${SITE.emergencyPhone.replace(/[^\d+]/g, "")}`}>{SITE.emergencyPhone}</a>. Nous venons.</p>
                : <p>Fermez le robinet de la bouteille, ouvrez les fenêtres, n&apos;allumez ni flamme ni interrupteur, puis appelez-nous.</p>}
            </Reveal>
          </div>
          <p className="price-note">Première bouteille : consigne de {gnf(prices.kg6.deposit)} GNF (6 kg) ou {gnf(prices.kg12.deposit)} GNF (12,5 kg), comptée à part.</p>
        </section>

        {/* Questions */}
        <section className="band" id="questions">
          <div className="wrap narrow">
            <p className="eyebrow center">Questions</p>
            <h2 className="center">Vous vous demandez sûrement</h2>
            <Faq items={FAQ} />
          </div>
        </section>

        {/* Appel à l'action */}
        <section className="wrap" id="commander">
          <Reveal className="cta">
            <div>
              <h2>Passez au gaz,<br /><em>simplement.</em></h2>
              <p>Téléchargez l&apos;application ou écrivez-nous sur WhatsApp.</p>
            </div>
            <div className="cta-btns">
              <StoreLink kind="any" className="btn btn-primary big">Télécharger l&apos;application</StoreLink>
              {WHATSAPP_URL && <a className="btn btn-outline big" href={WHATSAPP_URL} {...ext}>WhatsApp {wa}</a>}
            </div>
          </Reveal>
        </section>
      </main>
      <SoonNote />

      <footer className="foot">
        <div className="wrap foot-in">
          <div className="foot-brand">
            <a href="#top" className="brand"><span className="sym" aria-hidden="true" /><b>blue energy</b></a>
            <p>Livré. Pesé. Sécurisé.<br />Blue Energy SARL · Conakry, République de Guinée
              {SITE.rccm && <><br />RCCM : {SITE.rccm}</>}</p>
          </div>
          <div className="foot-cols">
            <div><h4>Service</h4><a href="#etapes">Comment ça marche</a><a href="#prix">Prix</a><a href="#depots">Dépôts</a></div>
            <div><h4>Contact</h4>
              {WHATSAPP_URL && <a href={WHATSAPP_URL} {...ext}>WhatsApp</a>}
              {SITE.email && <a href={`mailto:${SITE.email}`}>{SITE.email}</a>}
              <a className="red" href="#prix">Urgence fuite</a></div>
            {hasSocial && (
              <div><h4>Suivez-nous</h4>
                <div className="social">
                  {SITE.facebook && <a href={SITE.facebook} {...ext} aria-label="Facebook"><Icon d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v7h4v-7h3l1-4h-4V8z" /></a>}
                  {SITE.instagram && <a href={SITE.instagram} {...ext} aria-label="Instagram"><Icon><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".8" /></Icon></a>}
                  {SITE.tiktok && <a href={SITE.tiktok} {...ext} aria-label="TikTok"><Icon d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.5" /></a>}
                </div>
              </div>
            )}
          </div>
        </div>
        <p className="wrap copy">© <Year /> Blue Energy SARL</p>
      </footer>
    </>
  );
}
