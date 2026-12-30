import type { Lang } from '../data/i18n';
import type { SectionId } from '../data/sections';

interface FooterProps {
  lang: Lang;
  onNavigate: (id: SectionId) => void;
}

const USEFUL_LINKS: readonly { label: Record<Lang, string>; href: string }[] = [
  {
    label: {
      pt: 'Portal da Procuradoria-Geral da República',
      en: 'Attorney General’s Office Portal',
    },
    href: 'https://www.pgr.gov.mz/',
  },
  {
    label: {
      pt: 'Portal do Governo de Moçambique',
      en: 'Government of Mozambique Portal',
    },
    href: 'https://portaldogoverno.gov.mz/',
  },
  {
    label: {
      pt: 'SENAMI — Portal de Agendamentos',
      en: 'SENAMI — Appointment Portal',
    },
    href: 'https://agendamento.senami.gov.mz/',
  },
  {
    label: {
      pt: 'ePBI — Pedido electrónico do BI',
      en: 'ePBI — Electronic ID Application',
    },
    href: 'https://www.dnic.gov.mz/bookAppointmentWithoutLogin',
  },
];

const GALLERY_ITEMS: readonly { src: string; alt: Record<Lang, string> }[] = [
  { src: '/images/laboratorio.jpg', alt: { pt: 'Laboratório forense', en: 'Forensic laboratory' } },
  {
    src: '/images/tecnica-criminalistica.jpg',
    alt: { pt: 'Técnica criminalística', en: 'Forensic technique' },
  },
  {
    src: '/images/direccao-maputo.jpg',
    alt: { pt: 'Direcção da Cidade de Maputo', en: 'Maputo City Directorate' },
  },
  {
    src: '/images/sernic-sede-frontal.jpg',
    alt: { pt: 'Fachada do SERNIC', en: 'SERNIC facade' },
  },
];

export function Footer({ lang, onNavigate }: FooterProps) {
  const isPt = lang === 'pt';

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {/* Coluna 1: Identidade e Contactos SERNIC */}
        <div className="footer-brand">
          <div className="footer-logo-row">
            <img src="/images/brasao-sernic.png" alt="Brasão do SERNIC" />
            <span className="footer-logo-sep" aria-hidden="true" />
            <div>
              <strong>SERNIC</strong>
              <small>
                {isPt
                  ? 'Serviço Nacional de Investigação Criminal'
                  : 'National Criminal Investigation Service'}
              </small>
            </div>
          </div>

          <ul className="footer-contact-list">
            <li>
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s7-6.2 7-11.5a7 7 0 10-14 0C5 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              <span>Rua John Issa, Maputo</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.4 1.9.6 2.8.7a2 2 0 011.8 2z" />
              </svg>
              <a href="tel:21421824">21421824</a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="M3.5 7l8.5 6 8.5-6" />
              </svg>
              <a href="mailto:denuncias@sernic.gov.mz">denuncias@sernic.gov.mz</a>
            </li>
          </ul>
        </div>

        {/* Coluna 2: Links Úteis oficiais */}
        <div className="footer-col">
          <h3>{isPt ? 'Links Úteis' : 'Useful Links'}</h3>
          <ul className="footer-links">
            {USEFUL_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <span>{link.label[lang]}</span>
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna 3: Galeria SERNIC */}
        <div className="footer-col">
          <div className="footer-col-head">
            <h3>{isPt ? 'Galeria' : 'Gallery'}</h3>
            <button
              type="button"
              className="footer-see-all"
              onClick={() => onNavigate('noticias')}
            >
              {isPt ? 'Ver tudo →' : 'View all →'}
            </button>
          </div>
          <div className="footer-gallery">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.src}
                type="button"
                className="footer-thumb"
                onClick={() => onNavigate('noticias')}
                aria-label={item.alt[lang]}
              >
                <img src={item.src} alt={item.alt[lang]} />
              </button>
            ))}
          </div>
        </div>

        {/* Coluna 4: Contacto Rápido / Denúncias SERNIC */}
        <div className="footer-col">
          <h3>{isPt ? 'Contacto Rápido' : 'Quick Contact'}</h3>
          <div className="footer-quick-card">
            <div className="footer-quick-head">
              <img src="/images/brasao-sernic.png" alt="" aria-hidden="true" />
              <div>
                <a href="tel:21421824" className="footer-hotline">
                  21421824
                </a>
                <span className="footer-quick-sub">
                  {isPt ? 'Canal de Denúncias' : 'Reporting Hotline'}
                </span>
                <a href="mailto:denuncias@sernic.gov.mz" className="footer-quick-mail">
                  denuncias@sernic.gov.mz
                </a>
              </div>
            </div>
            <button
              type="button"
              className="footer-cta-btn"
              onClick={() => onNavigate('denuncia')}
            >
              {isPt ? 'Fazer uma denúncia' : 'Submit a report'}
            </button>
          </div>
        </div>
      </div>

      {/* Faixa inferior de direitos e endereço */}
      <div className="footer-bottom">
        <span>
          © 2026 SERNIC —{' '}
          {isPt
            ? 'Serviço Nacional de Investigação Criminal. Protótipo de proposta.'
            : 'National Criminal Investigation Service. Proposal prototype.'}
        </span>
        <span>Rua John Issa, Maputo · 21421824</span>
      </div>
    </footer>
  );
}
