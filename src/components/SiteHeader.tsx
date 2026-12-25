import Link from "next/link";

function BrandMark() {
  return <span className="as-brand" aria-hidden="true"><svg viewBox="0 0 64 64"><defs><linearGradient id="asHeaderBlue" x1="8" y1="5" x2="54" y2="59" gradientUnits="userSpaceOnUse"><stop stopColor="#9DC4FF"/><stop offset=".5" stopColor="#3978F6"/><stop offset="1" stopColor="#1743A1"/></linearGradient><filter id="asHeaderShadow" x="0" y="0" width="64" height="64"><feGaussianBlur stdDeviation="2"/></filter></defs><path d="M7 49 25 12a5 5 0 0 1 9 0l8 16-8 16-5-10-7 15H7Z" fill="#0c2b68" opacity=".25" filter="url(#asHeaderShadow)" transform="translate(1 4)"/><path d="M7 49 25 12a5 5 0 0 1 9 0l8 16-8 16-5-10-7 15H7Z" fill="url(#asHeaderBlue)" stroke="#DCE9FF" strokeWidth="1.5" strokeLinejoin="round"/><path d="m30 44 12-25 15 30H39l-4-9-5 4Z" fill="url(#asHeaderBlue)" stroke="#DCE9FF" strokeWidth="1.5" strokeLinejoin="round"/><path d="M12 51h42" stroke="#8DB7FF" strokeWidth="3" strokeLinecap="round"/></svg></span>;
}

export function SiteHeader() {
  return <header className="bk-header"><div className="bk-header__inner">
    <Link href="/" aria-label="ACQUISITION SYSTEM — accueil" className="as-wordmark"><BrandMark/><span><b>ACQUISITION</b><small>SYSTEM<span>.</span></small></span></Link>
    <nav aria-label="Navigation principale"><a href="#booking">Diagnostic</a><a href="#diagnostic">Notre méthode</a><a href="#contact">Contact</a></nav>
    <a className="bk-header__cta" href="#booking">Demander un diagnostic <span>↗</span></a>
  </div></header>;
}
