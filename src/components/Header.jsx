export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__left">
        <span className="site-header__dot" />
        <span className="site-header__wordmark">cybervales</span>
      </div>
      <div className="site-header__right">
        <a href="mailto:valen@cybervales.com" className="site-header__link">
          valen@cybervales.com
        </a>
        <a
          href="https://github.com/cybervales"
          target="_blank"
          rel="noreferrer"
          className="site-header__link"
        >
          github.com/cybervales
        </a>
        <span className="site-header__available">Available for work</span>
      </div>
    </header>
  )
}
