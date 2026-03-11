export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__left">
        <span className="site-footer__available">Available for freelance work</span>
        <a
          href="https://github.com/cybervales"
          target="_blank"
          rel="noreferrer"
          className="site-footer__github"
        >
          github.com/cybervales
        </a>
      </div>
      <div className="site-footer__links">
        <a href="mailto:valen@cybervales.com" className="site-footer__link">Email ↗</a>
        <a href="#" className="site-footer__link" onClick={e => e.preventDefault()}>Upwork ↗</a>
        <a
          href="https://github.com/cybervales"
          target="_blank"
          rel="noreferrer"
          className="site-footer__link"
        >
          GitHub ↗
        </a>
      </div>
    </footer>
  )
}
