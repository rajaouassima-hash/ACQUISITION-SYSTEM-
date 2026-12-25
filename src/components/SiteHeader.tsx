function BrandMark() {
  return <span className="as-brand" aria-hidden="true"><svg viewBox="0 0 40 40" role="img"><path d="M5 30 17.5 6 25 20.5 31 9 37 30H5Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><path d="M12 30h22" stroke="#3978f6" strokeWidth="3" strokeLinecap="round"/></svg></span>;
}

export function SiteHeader() {
  return <header className="bk-header"><div className="bk-header__inner">
    <a href="/" aria-label="ACQUISITION SYSTEM — accueil" className="as-wordmark"><BrandMark/><span><b>ACQUISITION</b><small>SYSTEM<span>.</span></small></span></a>
    <nav aria-label="Navigation principale"><a href="#booking">Diagnostic</a><a href="#diagnostic">Notre méthode</a><a href="#contact">Contact</a></nav>
    <a className="bk-header__cta" href="#booking">Parler de mon projet <span>↗</span></a>
  </div></header>;
}
