import { UI_COPY, type Lang } from '../../data/i18n';
import type { Direccao } from '../../types/database';

interface DireccoesSectionProps {
  direccoes: Direccao[];
  lang: Lang;
}

export function DireccoesSection({ direccoes, lang }: DireccoesSectionProps) {
  const t = UI_COPY[lang];
  return (
    <section id="direccoes" data-t="Direcções">
      <h1>{t.dirTitle}</h1>

      <div className="grid" id="dirs">
        {direccoes.map((dir) => (
          <div key={dir.id} className="ficha">
            <h3>{dir.nome}</h3>
            {dir.endereco}
            {dir.telefone ? (
              <span className="ficha-meta">
                Tel: <a href={`tel:${dir.telefone}`}>{dir.telefone}</a>
              </span>
            ) : null}
            {dir.email ? (
              <span className="ficha-meta">
                <a href={`mailto:${dir.email}`}>{dir.email}</a>
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
