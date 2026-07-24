import Link from "next/link";

const links = [
  { href: "/", label: "Trang chủ" },
  { href: "/products", label: "Sản phẩm" },
  { href: "/solutions", label: "Giải pháp" },
  { href: "/pricing", label: "Bảng giá" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" aria-label="Về trang chủ [TÊN SẢN PHẨM]">
          [TÊN SẢN PHẨM]
        </Link>
        <nav className="site-nav" aria-label="Điều hướng chính">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
