import Link from "next/link";

export function SiteHeader() {
  return <header className="bk-header"><div className="bk-header__inner">
    <Link href="/" aria-label="DIGILAK accueil" className="bk-footer__logo">DIGILAK<span>.</span></Link>
    <nav aria-label="Navigation principale"><a href="#booking">Notre approche</a><a href="#booking">Nos services</a><a href="#booking">Contact</a></nav>
    <a className="bk-header__cta" href="#booking">Réserver un diagnostic <span>↗</span></a>
  </div></header>;
}
