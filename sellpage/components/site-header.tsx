import Link from "next/link";

import { siteContent } from "../content/site";

type SiteHeaderProps = {
  status?: string;
};

export function SiteHeader({ status }: SiteHeaderProps) {
  const { brand, navigation, primaryAction } = siteContent;

  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Link className="brand" href="/" aria-label={brand.homeLabel}>
          <img
            className="brand-logo"
            src={brand.logoSrc}
            alt=""
            aria-hidden="true"
          />
          <span>{brand.name}</span>
          {status ? <span className="brand-status">{status}</span> : null}
        </Link>

        <nav className="main-nav" aria-label="Điều hướng chính">
          {navigation.map((item) => (
            <Link
              className={item.href === "/bang-gia" ? "nav-pricing-link" : undefined}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          className="button button-primary nav-cta"
          href={primaryAction.href}
        >
          {primaryAction.label}
        </Link>
      </div>
    </header>
  );
}
