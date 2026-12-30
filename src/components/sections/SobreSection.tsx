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
        <div className="ficha">
          <h3>{t.missao}</h3>
          {t.missaoText}
        </div>
        <div className="ficha">
          <h3>{t.visao}</h3>
          {t.visaoText}
        </div>
        <div className="ficha">
          <h3>{t.valores}</h3>
          {t.valoresText}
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
