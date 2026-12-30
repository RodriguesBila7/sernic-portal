import { UI_COPY, type Lang } from '../data/i18n';
import type { SectionId } from '../data/sections';

interface SedeBannerProps {
  lang: Lang;
  onNavigate: (id: SectionId) => void;
}

export function SedeBanner({ lang, onNavigate }: SedeBannerProps) {
  const t = UI_COPY[lang];

  return (
    <section className="at-hero" aria-label={t.sedeTitle}>
      {/* Fundo branco/claro com ondas vectoriais subtis na base (idêntico à imagem de referência) */}
      <svg
        className="at-waves"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 120 Q 340 40 720 110 T 1440 85" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.22" />
        <path d="M0 132 Q 360 55 740 120 T 1440 96" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.18" />
        <path d="M0 144 Q 380 70 760 130 T 1440 108" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.15" />
        <path d="M0 156 Q 400 84 780 140 T 1440 120" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.12" />
        <path d="M0 108 Q 320 26 700 100 T 1440 74" fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.16" />
        <path d="M0 96 Q 300 14 680 90 T 1440 62" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.12" />
      </svg>

      {/* Triângulo/dobra geométrica subtil sob o canto esquerdo do cartão (estilo AT) */}
      <span className="at-fold" aria-hidden="true" />

      {/* Cartão esquerdo azul institucional com o brasão transparente SERNIC + divisor + nome */}
      <div className="at-brand-card">
        <img
          className="at-emblem"
          src="/images/brasao-sernic.png"
          alt="Brasão do SERNIC"
        />
        <span className="at-divider" aria-hidden="true" />
        <h2>{t.sedeTitle}</h2>
        <div className="at-cta-row">
          <button
            type="button"
            className="at-btn primary"
            onClick={() => onNavigate('denuncia')}
          >
            {t.sedeReportCta}
          </button>
          <button
            type="button"
            className="at-btn ghost"
            onClick={() => onNavigate('contactos')}
          >
            {t.sedeContactCta}
          </button>
        </div>
      </div>

      {/* Painel direito com a foto frontal do SERNIC centrando o Sr. Presidente no tapete vermelho */}
      <div className="at-photo-panel">
        <img
          className="at-photo"
          src="/images/sernic-sede-frontal.jpg"
          alt={t.sedePhotoAlt}
        />
        <span className="at-photo-edge" aria-hidden="true" />
      </div>

      {/* Filete laranja-dourado subtil na base ligando ao painel Detroit */}
      <span className="at-accent-line" aria-hidden="true" />
    </section>
  );
}
