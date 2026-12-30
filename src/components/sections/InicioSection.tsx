import { useState } from 'react';
import { UI_COPY, type Lang } from '../../data/i18n';
import { CENTRAL_UNITS, type CentralUnit, type SubUnit } from '../../data/lei52025';
import type { SectionId } from '../../data/sections';
import { playTone } from '../../lib/audio';

interface InicioSectionProps {
  lang: Lang;
  onNavigate: (id: SectionId) => void;
}

const HUB_X = 500;
const HUB_Y = 380;

export function InicioSection({ lang, onNavigate }: InicioSectionProps) {
  const t = UI_COPY[lang];
  const [activeUnit, setActiveUnit] = useState<CentralUnit>(() => CENTRAL_UNITS[0]);
  const [activeSubId, setActiveSubId] = useState<string | null>(
    () => CENTRAL_UNITS[0].subUnits?.[0]?.id ?? null
  );

  const selectUnit = (unit: CentralUnit) => {
    setActiveUnit(unit);
    setActiveSubId(unit.subUnits?.[0]?.id ?? null);
  };

  const activeSub: SubUnit | undefined = activeUnit.subUnits?.find((s) => s.id === activeSubId);

  return (
    <section id="inicio" data-t="Início">
      <h1>{t.heroTitle}</h1>
      <p>
        {t.heroSubtitle} ·{' '}
        <span className="law-ref-inline">
          {lang === 'pt'
            ? 'Estrutura central — Art. 21.º, n.º 2 da Lei n.º 5/2025'
            : 'Central structure — Art. 21(2) of Law No. 5/2025'}
        </span>
      </p>

      {/* Constelação orbital com TODAS as 8 Unidades Centrais (Art. 21.º, n.º 2 da Lei n.º 5/2025) */}
      <nav className="orbita orbita-constellation orbita-8" id="orbita" aria-label={t.orbitAria}>
        <svg
          className="orbit-geometry"
          viewBox="0 0 1000 760"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <circle className="og-ring og-outer" cx={HUB_X} cy={HUB_Y} r="325" />
          <circle className="og-ring og-dash" cx={HUB_X} cy={HUB_Y} r="286" />
          <circle className="og-ring og-arc-a" cx={HUB_X} cy={HUB_Y} r="236" />
          <circle className="og-ring og-arc-b" cx={HUB_X} cy={HUB_Y} r="206" />
          <circle className="og-ring og-inner" cx={HUB_X} cy={HUB_Y} r="172" />

          {CENTRAL_UNITS.map((unit) => {
            const x = (unit.left / 100) * 1000;
            const y = (unit.top / 100) * 760;
            const isActive = activeUnit.id === unit.id;
            return (
              <g key={unit.id}>
                <line
                  className={isActive ? 'og-spoke active' : 'og-spoke'}
                  x1={HUB_X}
                  y1={HUB_Y}
                  x2={x}
                  y2={y}
                />
                <circle
                  className={isActive ? 'og-node active' : 'og-node'}
                  cx={x}
                  cy={y}
                  r={isActive ? 7 : 5}
                />
              </g>
            );
          })}

          <line className="og-tick" x1="500" y1="36" x2="500" y2="58" />
          <line className="og-tick" x1="500" y1="702" x2="500" y2="724" />
          <line className="og-tick" x1="156" y1="380" x2="178" y2="380" />
          <line className="og-tick" x1="822" y1="380" x2="844" y2="380" />
        </svg>

        <div className="orbit-hub">
          <img src="/images/brasao-sernic.png" alt="Brasão do SERNIC" />
        </div>

        {CENTRAL_UNITS.map((unit) => {
          const isSelected = activeUnit.id === unit.id;
          return (
            <button
              key={unit.id}
              type="button"
              className={isSelected ? 'orbita-btn active' : 'orbita-btn'}
              style={{ left: `${unit.left}%`, top: `${unit.top}%` }}
              aria-pressed={isSelected}
              onMouseEnter={() => {
                selectUnit(unit);
                playTone(1800, 0.02);
              }}
              onFocus={() => selectUnit(unit)}
              onClick={() => selectUnit(unit)}
            >
              {unit.label[lang]}
            </button>
          );
        })}
      </nav>

      {/* Painel de detalhe e composição oficial da unidade seleccionada (Lei n.º 5/2025) */}
      <div id="dica" className="dir-info dir-info-wide" aria-live="polite">
        <span className="dir-info-tag">{activeUnit.shortTag[lang]}</span>
        <h3>{activeUnit.label[lang]}</h3>
        <p>{activeUnit.description[lang]}</p>
        <p className="dir-leadership">{activeUnit.leadership[lang]}</p>

        {/* Subunidades / Composição oficial clicável */}
        {activeUnit.subUnits && activeUnit.subUnits.length > 0 ? (
          <div className="subunit-wrap">
            <span className="subunit-heading">
              {lang === 'pt'
                ? 'Composição oficial (clique para ver funções):'
                : 'Official composition (click to view functions):'}
            </span>
            <div className="subunit-chips" role="tablist" aria-label={activeUnit.label[lang]}>
              {activeUnit.subUnits.map((sub) => {
                const isSubActive = sub.id === activeSubId;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    role="tab"
                    aria-selected={isSubActive}
                    className={isSubActive ? 'subunit-chip active' : 'subunit-chip'}
                    onClick={() => setActiveSubId(sub.id)}
                  >
                    <small>{sub.article}</small>
                    {sub.name[lang]}
                  </button>
                );
              })}
            </div>

            {activeSub ? (
              <div className="subunit-detail">
                <div className="subunit-detail-head">
                  <strong>{activeSub.name[lang]}</strong>
                  <span className="subunit-badge">
                    {activeSub.group ? `${activeSub.group[lang]} · ` : ''}
                    {activeSub.article}
                  </span>
                </div>
                {activeSub.direction ? (
                  <p className="subunit-direction">{activeSub.direction[lang]}</p>
                ) : null}
                <p className="subunit-summary">{activeSub.summary[lang]}</p>
                <ul className="subunit-list">
                  {activeSub.functions[lang].map((fn) => (
                    <li key={fn}>{fn}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Funções principais quando não há subunidades */}
        {!activeUnit.subUnits && activeUnit.highlights ? (
          <ul className="subunit-list dir-direct-list">
            {activeUnit.highlights[lang].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}

        <div className="dir-actions">
          <button
            type="button"
            className="dir-info-link"
            onClick={() => onNavigate(activeUnit.targetSection)}
          >
            {t.orbitViewMore} →
          </button>
          <button
            type="button"
            className="dir-info-link secondary"
            onClick={() => onNavigate('legislacao')}
          >
            {lang === 'pt' ? 'Ver Lei n.º 5/2025' : 'View Law No. 5/2025'} →
          </button>
        </div>
      </div>

      {/* Galeria hexagonal 2cm abaixo de .dir-info, vidro claro */}
      <div className="hex hex-glass">
        <span className="hex-beam" aria-hidden="true" />
        <figure>
          <img src="/images/laboratorio.jpg" alt={t.hexLab} />
          <figcaption>{t.hexLab}</figcaption>
        </figure>
        <figure>
          <img src="/images/tecnica-criminalistica.jpg" alt={t.hexTech} />
          <figcaption>{t.hexTech}</figcaption>
        </figure>
        <figure>
          <img src="/images/direccao-maputo.jpg" alt={t.hexMaputo} />
          <figcaption>{t.hexMaputo}</figcaption>
        </figure>
      </div>
    </section>
  );
}
