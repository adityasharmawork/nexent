import { footer } from "@/content";
import { siteConfig } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer wrap">
      <div className="footer-grid">
        <div>
          <a className="brand" href="#top">
            <span className="mark" aria-hidden="true" /> {siteConfig.name}
          </a>
          <p className="tagline">{footer.tagline}</p>
        </div>

        {footer.columns.map((col) => (
          <div className="fcol" key={col.title}>
            <h5>{col.title}</h5>
            {col.links.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
            {col.title === "Build with us" && (
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            )}
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <span>
          © {year} {siteConfig.name}
        </span>
        <span>{footer.signoff}</span>
      </div>
    </footer>
  );
}
