import { UI_COPY, type Lang } from '../../data/i18n';

interface SobreSectionProps {
  lang: Lang;
}

export function SobreSection({ lang }: SobreSectionProps) {
  const t = UI_COPY[lang];
  return (
    <section id="sobre" data-t="Sobre">
      <h1>{t.sobreTitle}</h1>
      <p>{t.sobreLead}</p>

      <div className="grid">
        <div className="ficha ficha-mvv">
          <span className="mvv-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="12" cy="12" r="1.4" fill="currentColor" />
            </svg>
          </span>
          <h3>{t.missao}</h3>
          <p>{t.missaoText}</p>
        </div>

        <div className="ficha ficha-mvv">
          <span className="mvv-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.2 12s3.8-7 9.8-7 9.8 7 9.8 7-3.8 7-9.8 7-9.8-7-9.8-7z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </span>
          <h3>{t.visao}</h3>
          <p>{t.visaoText}</p>
        </div>

        <div className="ficha ficha-mvv">
          <span className="mvv-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l7.5 3v5.4c0 5-3.2 8.4-7.5 9.6-4.3-1.2-7.5-4.6-7.5-9.6V6L12 3z" />
              <path d="M8.8 12.2l2.2 2.2 4.4-4.4" />
            </svg>
          </span>
          <h3>{t.valores}</h3>
          <p>{t.valoresText}</p>
        </div>
      </div>

      <h2 style={{ marginTop: 44 }}>{t.elementosTitle}</h2>
      <div className="ident">
        <img src="/images/cracha-carteira.jpg" alt="Crachá e carteira do SERNIC" />
        <img
          src="/images/cartao-identificacao.jpg"
          alt="Espécime do cartão de identificação, frente e verso"
        />
      </div>
    </section>
  );
}
