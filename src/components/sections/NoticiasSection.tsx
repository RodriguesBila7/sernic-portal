import { UI_COPY, type Lang } from '../../data/i18n';
import type { Noticia } from '../../types/database';

interface NoticiasSectionProps {
  noticias: Noticia[];
  lang: Lang;
}

export function NoticiasSection({ noticias, lang }: NoticiasSectionProps) {
  const t = UI_COPY[lang];
  return (
    <section id="noticias" data-t="Notícias">
      <img className="faixa" src="/images/banner-noticias.jpg" alt={t.notBannerAlt} />
      <h1 style={{ marginTop: 24 }}>{t.notTitle}</h1>

      <div className="grid">
        {noticias.map((item) => (
          <article key={item.id} className="ficha">
            {item.imagem_url ? (
              <div className="foto">
                <img src={item.imagem_url} alt={item.titulo} />
              </div>
            ) : null}
            <h3>{item.titulo}</h3>
            {item.resumo}
          </article>
        ))}
      </div>
    </section>
  );
}
