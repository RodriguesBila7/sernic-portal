import { useEffect, useMemo, useState } from 'react';
import {
  FIGURE_META_I18N,
  SECTION_LABELS,
  THEME_COPY,
  UI_COPY,
  type Lang,
} from '../data/i18n';
import {
  FORENSIC_ICONS,
  SECTIONS,
  THEME_BANNERS,
  type ForensicIconKey,
  type SectionId,
} from '../data/sections';

interface ThemeBannerProps {
  activeSection: SectionId;
  lang: Lang;
}

const ALL_FIGURE_KEYS: ForensicIconKey[] = [
  'detective',
  'lupa',
  'pegada',
  'luva',
  'lanterna',
  'marca',
  'pasta',
  'fita',
  'bloco',
];

const FIGURE_CYCLE_MS = 2800;
const TEXT_CYCLE_MS = 7000;

export function ThemeBanner({ activeSection, lang }: ThemeBannerProps) {
  // Índice independente das frases do painel (muda automaticamente a cada 7s sem mudar de módulo)
  const [slideIndex, setSlideIndex] = useState(() => {
    const idx = SECTIONS.findIndex((s) => s.id === activeSection);
    return idx >= 0 ? idx : 0;
  });

  // Sincroniza o slide inicial quando o utilizador navega para outro módulo pelo menu superior
  useEffect(() => {
    const idx = SECTIONS.findIndex((s) => s.id === activeSection);
    if (idx >= 0) {
      setSlideIndex(idx);
    }
  }, [activeSection]);

  // Rotação automática das palavras do painel a cada 7 segundos (sem mudar de página)
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % SECTIONS.length);
    }, TEXT_CYCLE_MS);

    return () => window.clearInterval(timer);
  }, []);

  const displaySection = SECTIONS[slideIndex % SECTIONS.length];
  const displayId = displaySection.id;
  const [, , sectionIcons] = THEME_BANNERS[displayId];
  const [title, subtitle] = THEME_COPY[lang][displayId];
  const t = UI_COPY[lang];
  const currentLabel = SECTION_LABELS[lang][displayId];

  const sequence = useMemo<ForensicIconKey[]>(() => {
    const rest = ALL_FIGURE_KEYS.filter((key) => !sectionIcons.includes(key));
    return [...sectionIcons, ...rest];
  }, [sectionIcons]);

  const [figIndex, setFigIndex] = useState(0);

  useEffect(() => {
    setFigIndex(0);
  }, [displayId]);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setFigIndex((prev) => (prev + 1) % sequence.length);
    }, FIGURE_CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [sequence.length, displayId]);

  const activeKey = sequence[figIndex % sequence.length];
  const activeMeta = FIGURE_META_I18N[lang][activeKey];
  const stepLabel = String(slideIndex + 1).padStart(2, '0');
  const totalLabel = String(SECTIONS.length).padStart(2, '0');
  const figNum = String((figIndex % sequence.length) + 1).padStart(2, '0');

  return (
    <div id="fundo" role="region" aria-label={`${t.bannerRegion}: ${title}`}>
      <span className="db-beam db-beam-top" aria-hidden="true" />
      <span className="db-beam db-beam-bottom" aria-hidden="true" />
      <span className="db-sheen" aria-hidden="true" />
      <div className="db-grid" aria-hidden="true" />

      <svg className="db-streams" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
        <path className="db-stream s1" d="M-80 46 H260 L300 78 H640 L670 46 H1040 L1080 68 H1520" fill="none" />
        <path className="db-stream s2" d="M-80 174 H180 L215 142 H540 L590 174 H960 L1000 132 H1520" fill="none" />
        <path className="db-stream s3" d="M-80 112 H340 L372 96 H720 L756 128 H1180 L1212 112 H1520" fill="none" />
        <circle className="db-node n1" cx="300" cy="78" r="2.6" />
        <circle className="db-node n2" cx="670" cy="46" r="2.6" />
        <circle className="db-node n3" cx="590" cy="174" r="2.6" />
        <circle className="db-node n4" cx="1000" cy="132" r="2.6" />
      </svg>

      <div className="banner-inner">
        <div className="banner-copy">
          <div key={displayId} className="banner-text-anim">
            <div className="banner-kicker">
              <span className="db-led" aria-hidden="true" />
              <span>{currentLabel}</span>
              <span className="banner-sep" aria-hidden="true">//</span>
              <span className="banner-idx">
                {stepLabel} · {totalLabel}
              </span>
              <span className="banner-code-tag" aria-hidden="true">
                {t.sysActive}
              </span>
            </div>

            <strong>{title}</strong>
            <p>{subtitle}</p>
          </div>

          <div className="banner-meta-row">
            {/* Barras inferiores apenas alternam o texto do painel (não navegam para outros módulos) */}
            <div className="banner-steps" role="tablist" aria-label={t.bannerRegion}>
              {SECTIONS.map((sec, i) => (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  className={i === slideIndex ? 'banner-step active' : 'banner-step'}
                  aria-selected={i === slideIndex}
                  aria-label={`${SECTION_LABELS[lang][sec.id]} (${i + 1}/${SECTIONS.length})`}
                  title={THEME_COPY[lang][sec.id][0]}
                  onClick={() => setSlideIndex(i)}
                />
              ))}
            </div>
            <span className="banner-coords" aria-hidden="true">
              SRN-MZ · 25.9692°S 32.5732°E
            </span>
          </div>
        </div>

        <button
          type="button"
          className="banner-stage"
          onClick={() => setFigIndex((prev) => (prev + 1) % sequence.length)}
          aria-label={`${t.currentFigure}: ${activeMeta.label}. ${t.nextFigureAria}`}
          title={t.nextFigureTitle}
        >
          <span className="stage-corner tl" aria-hidden="true" />
          <span className="stage-corner tr" aria-hidden="true" />
          <span className="stage-corner bl" aria-hidden="true" />
          <span className="stage-corner br" aria-hidden="true" />

          <div className="stage-reticle" aria-hidden="true">
            <div className="hud-ring hud-ring-outer" />
            <div className="hud-ring hud-ring-seg" />
            <div className="hud-ring hud-ring-inner" />
            <div className="hud-sweep" />
          </div>
          <span className="stage-scanline" aria-hidden="true" />

          <div className="stage-head" aria-hidden="true">
            <span className="stage-tag">{activeMeta.code}</span>
            <span className="stage-count">
              {figNum} / {String(sequence.length).padStart(2, '0')}
            </span>
          </div>

          <div className="stage-viewport" aria-hidden="true">
            {sequence.map((key, idx) => {
              const isCurrent = idx === figIndex;
              const isPrev = idx === (figIndex - 1 + sequence.length) % sequence.length;
              const cls = isCurrent
                ? 'stage-figure is-active'
                : isPrev
                  ? 'stage-figure is-exit'
                  : 'stage-figure is-waiting';

              return (
                <div
                  key={`${displayId}-${key}`}
                  className={cls}
                  dangerouslySetInnerHTML={{ __html: FORENSIC_ICONS[key] }}
                />
              );
            })}
          </div>

          <div className="stage-foot" aria-hidden="true">
            <svg className="stage-wave" viewBox="0 0 220 24" preserveAspectRatio="none">
              <path
                className="wave-track"
                d="M0 12 L28 12 L38 6 L50 18 L64 3 L78 21 L92 10 L106 14 L126 12 L142 5 L156 19 L170 8 L184 14 L220 12"
                fill="none"
              />
              <path
                className="wave-glow"
                d="M0 12 L28 12 L38 6 L50 18 L64 3 L78 21 L92 10 L106 14 L126 12 L142 5 L156 19 L170 8 L184 14 L220 12"
                fill="none"
              />
            </svg>
            <div className="stage-label">
              <span>{activeMeta.label}</span>
              <span className="stage-dots">
                {sequence.map((k, idx) => (
                  <i key={k} className={idx === figIndex ? 'on' : undefined} />
                ))}
              </span>
            </div>
            <div className="stage-progress">
              <span
                key={`${displayId}-${figIndex}`}
                className="stage-progress-fill"
                style={{ animationDuration: `${FIGURE_CYCLE_MS}ms` }}
              />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
