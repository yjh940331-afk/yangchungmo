import { footer, site } from '../data/siteContent'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-seal">
            <span className="logo-seal" aria-hidden="true">
              양
            </span>
            <span className="logo-text">{site.name}</span>
          </div>
          <p className="footer-copy">{footer.copyright}</p>
          <p className="footer-disclaimer">{footer.disclaimer}</p>
          <p className="footer-updated">{footer.updated}</p>
        </div>

        <details className="footer-sources">
          <summary>{footer.sourcesTitle}</summary>
          <ul>
            {footer.sources.map((source) => (
              <li key={source.label}>
                {source.url ? (
                  <a href={source.url} target="_blank" rel="noopener noreferrer">
                    {source.label}
                  </a>
                ) : (
                  source.label
                )}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  )
}
