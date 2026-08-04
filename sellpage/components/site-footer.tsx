import Link from "next/link";

import { siteContent } from "../content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-bottom">
        <p>{siteContent.footer.copyright}</p>
        <div>
          {siteContent.footer.links.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
