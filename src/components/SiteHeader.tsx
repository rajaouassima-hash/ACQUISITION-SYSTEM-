export function SiteHeader() {
  return <header className="bk-header"><div className="bk-header__inner">
    <a href="/" aria-label="DIGILAK accueil" className="bk-footer__logo">DIGILAK<span>.</span></a>
    <nav aria-label="Navigation principale"><a href="#booking">Réserver</a><a href="#diagnostic">Le diagnostic</a><a href="#contact">Contact</a></nav>
    <a className="bk-header__cta" href="#booking">Réserver un appel <span>↗</span></a>
  </div></header>;
}
