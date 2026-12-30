import { useState } from 'react';
import { UI_COPY, type Lang } from '../../data/i18n';
import { LEI_5_2025_CHAPTERS } from '../../data/lei52025';
import type { Legislacao } from '../../types/database';

interface LegislacaoSectionProps {
  legislacao: Legislacao[];
  lang: Lang;
}

export function LegislacaoSection({ legislacao, lang }: LegislacaoSectionProps) {
  const t = UI_COPY[lang];
  const [openChapter, setOpenChapter] = useState<string>('Capítulo III');

  return (
    <section id="legislacao" data-t="Legislação">
      <h1>{t.legTitle}</h1>

      <div className="grid">
        {legislacao.map((doc) => (
          <div key={doc.id} className="ficha">
            {doc.numero_diploma ? (
              <span className="selo">{doc.numero_diploma}</span>
            ) : null}
            <h3>{doc.titulo}</h3>
            <p>{doc.descricao}</p>
            {doc.ano ? <span className="ficha-meta">{doc.ano}</span> : null}
            {doc.pdf_url ? (
              <span className="ficha-meta">
                <a href={doc.pdf_url} target="_blank" rel="noopener noreferrer">
                  {t.legOpenPdf}
                </a>
              </span>
            ) : null}
          </div>
        ))}
      </div>

      {/* Índice oficial da Lei n.º 5/2025, de 13 de Junho (Boletim da República I Série — N.º 112) */}
      <div className="law-reader">
        <div className="law-reader-head">
          <span className="dir-info-tag">
            {lang === 'pt'
              ? 'BOLETIM DA REPÚBLICA · I SÉRIE — N.º 112 · SUPLEMENTO'
              : 'OFFICIAL GAZETTE · SERIES I — NO. 112 · SUPPLEMENT'}
          </span>
          <h2>
            {lang === 'pt'
              ? 'Lei n.º 5/2025, de 13 de Junho'
              : 'Law No. 5/2025, of June 13'}
          </h2>
          <p>
            {lang === 'pt'
              ? 'Revisão da Lei n.º 2/2017, de 9 de Janeiro — Aprovada pela Assembleia da República aos 26 de Maio de 2025 e promulgada aos 13 de Junho de 2025. Entrada em vigor na data da publicação (80 artigos).'
              : 'Revision of Law No. 2/2017, of January 9 — Approved by the Assembly of the Republic on May 26, 2025 and enacted on June 13, 2025. Effective upon publication (80 articles).'}
          </p>
        </div>

        <div className="law-chapters">
          {LEI_5_2025_CHAPTERS.map((chap) => {
            const isOpen = openChapter === chap.number;
            return (
              <div key={chap.number} className={isOpen ? 'law-chap open' : 'law-chap'}>
                <button
                  type="button"
                  className="law-chap-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenChapter(isOpen ? '' : chap.number)}
                >
                  <span className="law-chap-num">{chap.number}</span>
                  <strong>{chap.title[lang]}</strong>
                  <small>{chap.articles}</small>
                </button>
                {isOpen ? (
                  <div className="law-chap-body">
                    <p>{chap.summary[lang]}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
