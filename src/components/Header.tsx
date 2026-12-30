import { SECTION_LABELS, UI_COPY, type Lang, type ThemeMode } from '../data/i18n';
import { SECTIONS, type SectionId } from '../data/sections';

interface HeaderProps {
  activeSection: SectionId;
  soundOn: boolean;
  theme: ThemeMode;
  lang: Lang;
  onToggleSound: () => void;
  onToggleTheme: () => void;
  onChangeLang: (lang: Lang) => void;
  onNavigate: (id: SectionId) => void;
}

export function Header({
  activeSection,
  soundOn,
  theme,
  lang,
  onToggleSound,
  onToggleTheme,
  onChangeLang,
  onNavigate,
}: HeaderProps) {
  const t = UI_COPY[lang];
  const labels = SECTION_LABELS[lang];

  return (
    <header className="site-header">
      <div className="header-top">
        <a className="marca" href="#inicio">
          <img src="/images/brasao-sernic.png" alt="Brasão do SERNIC" />
          <span className="marca-text">
            <strong>SERNIC</strong>
            <small>{t.brandSubtitle}</small>
          </span>
        </a>

        <div className="header-controls">
          <div className="lang-switch" role="group" aria-label="Idioma / Language">
            <button
              type="button"
              className={lang === 'pt' ? 'ctrl-btn active' : 'ctrl-btn'}
              aria-pressed={lang === 'pt'}
              onClick={() => onChangeLang('pt')}
            >
              PT
            </button>
            <button
              type="button"
              className={lang === 'en' ? 'ctrl-btn active' : 'ctrl-btn'}
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
            >
              ING
            </button>
          </div>

          <button
            id="tema-toggle"
            type="button"
            className="ctrl-pill"
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? t.lightAria : t.darkAria}
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5" />
                <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
              </svg>
            )}
            <span>{theme === 'dark' ? t.lightMode : t.darkMode}</span>
          </button>

          <button
            id="som"
            type="button"
            className="ctrl-pill"
            aria-pressed={soundOn}
            onClick={onToggleSound}
            title={soundOn ? t.soundOn : t.soundOff}
          >
            {soundOn ? (
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5L6 9H3v6h3l5 4V5z" />
                <path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5L6 9H3v6h3l5 4V5z" />
                <path d="M22 9l-6 6M16 9l6 6" />
              </svg>
            )}
            <span className="hide-xs">{soundOn ? t.soundOn : t.soundOff}</span>
          </button>
        </div>
      </div>

      <nav className="top-nav" aria-label={t.navAria}>
        {SECTIONS.map((sec) => {
          const isActive = sec.id === activeSection;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={isActive ? 'top-nav-link active' : 'top-nav-link'}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(sec.id);
              }}
            >
              {labels[sec.id]}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
